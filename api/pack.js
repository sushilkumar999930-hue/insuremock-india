const {createHmac,timingSafeEqual}=require('node:crypto')
const {SUPABASE_URL:url,SUPABASE_SERVICE_ROLE_KEY:service,SUPABASE_ANON_KEY:anon,
  RAZORPAY_KEY_ID:key,RAZORPAY_KEY_SECRET:secret}=process.env
const amount=9900, plan='ic38-45-test'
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
  if(!url||!service||!anon||!key?.startsWith('rzp_test_')||!secret)return res.status(503).json({error:'Test checkout setup is pending.'})
  const {action,order,paymentId,signature,paper,lang}=req.body||{}
  if(action==='config')return res.json({url,anon})
  const auth=await fetch(url+'/auth/v1/user',{headers:{apikey:anon,Authorization:req.headers.authorization||''}})
  if(!auth.ok)return res.status(401).json({error:'Please sign in again.'})
  const user=await auth.json()
  const headers={apikey:service,Authorization:'Bearer '+service,'Content-Type':'application/json'}
  const table=url+'/rest/v1/ic38_test_passes'
  try{
    if(action==='verify'){
      if(!/^order_[a-zA-Z0-9]+$/.test(order)||!/^pay_[a-zA-Z0-9]+$/.test(paymentId)||!/^\w{64}$/.test(signature))return res.status(400).end()
      const expected=createHmac('sha256',secret).update(order+'|'+paymentId).digest('hex')
      if(!timingSafeEqual(Buffer.from(expected),Buffer.from(signature)))return res.status(403).end()
      const [o,p]=await Promise.all([payment('orders/'+order),payment('payments/'+paymentId)])
      if(o.notes?.user!==user.id||o.notes?.plan!==plan||p.order_id!==o.id||p.status!=='captured'||p.amount!==amount||p.currency!=='INR')return res.status(409).json({error:'Payment capture pending. Retry verification shortly.'})
      await request(table+'?on_conflict=payment_id',{method:'POST',headers:{...headers,Prefer:'resolution=ignore-duplicates,return=minimal'},body:JSON.stringify({payment_id:p.id,user_id:user.id,expires_at:new Date((p.created_at+45*86400)*1000).toISOString()})})
    }
    const passes=await request(table+'?user_id=eq.'+encodeURIComponent(user.id)+'&select=expires_at&order=expires_at.desc&limit=1',{headers})
    const expires=passes[0]?.expires_at
    const active=Date.parse(expires)>Date.now()
    if(action==='order'&&!active){
      const o=await payment('orders',{amount,currency:'INR',notes:{user:user.id,plan}})
      return res.json({order:o.id,key,amount})
    }
    if(action==='paper'){
      if(!active)return res.status(402).json({error:'Pack required'})
      if(!Number.isInteger(paper)||paper<1||paper>15||!['hi','en'].includes(lang))return res.status(400).end()
      return res.json(await request(url+'/storage/v1/object/authenticated/ic38-test-papers/'+paper+'-'+lang+'.json',{headers}))
    }
    return res.json({active,expires})
  }catch{return res.status(502).json({error:'Could not complete request. Please retry.'})}
}
