const {createHmac,timingSafeEqual}=require('node:crypto')
const {SUPABASE_URL:url,IC38_ENTITLEMENT_KEY:entitlementKey,
  RAZORPAY_KEY_ID:key,RAZORPAY_KEY_SECRET:secret}=process.env
const {OAuth2Client}=require('google-auth-library')
const verifier=new OAuth2Client()
const plans=new Map([['short',{amount:9900,days:45}],['annual',{amount:59900,days:365}]])
const mode=key?.startsWith('rzp_live_')?'live':'test'
async function request(url,options){
  const res=await fetch(url,options)
  if(!res.ok)throw Error('Upstream request failed')
  return res.status===204||res.headers.get('content-length')==='0'?null:res.text().then(t=>t?JSON.parse(t):null)
}
function payment(path,body){
  return request('https://api.razorpay.com/v1/'+path,{method:body?'POST':'GET',headers:{
    Authorization:'Basic '+Buffer.from(key+':'+secret).toString('base64'),'Content-Type':'application/json'
  },body:JSON.stringify(body)})
}
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','private, no-store')
  if(req.method!=='POST')return res.status(405).end()
  if(req.headers.origin!=='https://'+req.headers.host)return res.status(403).end()
  const {action,order,paymentId,signature,paper,lang,plan}=req.body||{}
  const ready=Boolean(url&&entitlementKey&&secret&&/^rzp_(live|test)_/.test(key||''))
  if(action==='config')return res.json({ready,mode})
  if(action==='trial'){
    const token=req.cookies?.['__Host-insuremock']
    if(!token)return res.status(401).json({error:'Please sign in with Google.'})
    if(!['en','hi'].includes(lang))return res.status(400).end()
    try{
      const trial=await fetch(url+'/functions/v1/ic38-trial',{method:'POST',headers:{Authorization:'Bearer '+token},body:lang})
      if(trial.status===409)return res.json({used:true})
      if(!trial.ok)return res.status(trial.status).json({error:trial.status===401?'Please sign in again.':'Could not start your attempt. Please retry.'})
      return res.json(await trial.json())
    }catch{return res.status(503).json({error:'Could not reach the practice service.'})}
  }
  if(!ready)return res.status(503).json({error:'Checkout opens soon.'})
  let user
  try {
    const ticket=await verifier.verifyIdToken({idToken:req.cookies?.['__Host-insuremock'],audience:process.env.GOOGLE_CLIENT_ID})
    const payload=ticket.getPayload()
    if(!payload.email_verified||!payload.sub)throw Error()
    user={id:payload.sub}
  }catch{return res.status(401).json({error:'Sign in with Google to continue.'})}
  const entitlement=(action,fields={})=>request(url+'/functions/v1/ic38-entitlements',{
    method:'POST',headers:{Authorization:'Bearer '+entitlementKey,'Content-Type':'application/json'},
    body:JSON.stringify({action,user:user.id,mode,...fields})
  })
  try{
    if(action==='verify'){
      if(!/^order_[a-zA-Z0-9]+$/.test(order)||!/^pay_[a-zA-Z0-9]+$/.test(paymentId)||!/^\w{64}$/.test(signature))return res.status(400).end()
      const expected=createHmac('sha256',secret).update(order+'|'+paymentId).digest('hex')
      if(!timingSafeEqual(Buffer.from(expected),Buffer.from(signature)))return res.status(403).end()
      const [o,p]=await Promise.all([payment('orders/'+order),payment('payments/'+paymentId)])
      if(o.notes?.user!==user.id||!plans.has(o.notes?.plan)||p.order_id!==o.id||p.status!=='captured'||p.amount!==plans.get(o.notes.plan).amount||p.currency!=='INR')return res.status(409).json({error:'Payment capture pending. Retry verification shortly.'})
      return res.json(await entitlement('grant',{payment:p.id,expires:new Date((p.created_at+plans.get(o.notes.plan).days*86400)*1000).toISOString()}))
    }
    const {active,expires}=await entitlement('status')
    if(action==='order'&&!active){
      if(!plans.has(plan))return res.status(400).end()
      const {amount}=plans.get(plan)
      const o=await payment('orders',{amount,currency:'INR',notes:{user:user.id,plan}})
      return res.json({order:o.id,key,amount})
    }
    if(action==='paper'){
      if(!active)return res.status(402).json({error:'Pack required'})
      if(!Number.isInteger(paper)||paper<0||paper>149||!['hi','en'].includes(lang))return res.status(400).end()
      return res.json(await entitlement('paper',{paper,lang}))
    }
    return res.json({active,expires})
  }catch{return res.status(502).json({error:'Could not complete request. Please retry.'})}
}

