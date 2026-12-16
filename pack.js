async function packCall(action, fields={}){
  const response=await fetch('/api/pack',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(sessionStorage.ic38Token||'')},body:JSON.stringify({action,...fields})})
  const result=await response.json().catch(()=>({}))
  if(response.status===401)sessionStorage.removeItem('ic38Token')
  if(!response.ok)throw Error(result.error||'Request failed. Please retry.')
  return result
}
async function packPaper(paper,hi){
  const lang=hi?'hi':'en'
  if(!paper)return (await fetch('/0-'+lang+'.json')).json()
  const config=await packCall('config')
  if(!sessionStorage.ic38Token){
    show('Student account','<form id="packLogin"><label>Email <input type="email" required autocomplete="email"></label><label>Password <input type="password" required minlength="8"></label><button class="primary">Sign in</button><button value="signup">Create account</button></form>')
    document.querySelector('#packLogin').onsubmit=async event=>{
      event.preventDefault()
      const signup=event.submitter?.value==='signup'
      const [email,password]=event.target.querySelectorAll('input')
      try{
        const response=await fetch(config.url+'/auth/v1/'+(signup?'signup':'token?grant_type=password'),{method:'POST',headers:{apikey:config.anon,'Content-Type':'application/json'},body:JSON.stringify({email:email.value,password:password.value})})
        const data=await response.json()
        if(!response.ok)throw Error(data.msg||data.error_description||'Sign-in failed')
        if(data.access_token)sessionStorage.ic38Token=data.access_token
        else alert('Check your email to confirm your account, then sign in.')
        choose(id)
      }catch(error){alert(error.message)}
    }
    return
  }
  const pending=sessionStorage.ic38Payment
  if(pending){await packCall('verify',JSON.parse(pending));sessionStorage.removeItem('ic38Payment')}
  const status=await packCall('status')
  if(status.active)return packCall('paper',{paper,lang})
  show('IC-38 practice pack','<p>Mock tests 2–16 · ₹99 · 45 days</p><p>Test checkout uses simulated payments.</p><button class="primary" id="buyPack">Try test checkout</button><button id="packLogout">Sign out</button>')
  document.querySelector('#packLogout').onclick=()=>{sessionStorage.removeItem('ic38Token');choose(id)}
  document.querySelector('#buyPack').onclick=async event=>{
    const button=event.currentTarget
    button.disabled=true
    try{
      if(!window.Razorpay)await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://checkout.razorpay.com/v1/checkout.js';script.onload=resolve;script.onerror=()=>reject(Error('Checkout could not load'));document.head.append(script)})
      const o=await packCall('order')
      if(o.active){choose(id);return}
      new Razorpay({key:o.key,order_id:o.order,amount:o.amount,currency:'INR',name:'InsureMock India',description:'IC-38 mock tests · 45 days',handler:async result=>{
        const proof={order:o.order,paymentId:result.razorpay_payment_id,signature:result.razorpay_signature}
        sessionStorage.ic38Payment=JSON.stringify(proof)
        try{await packCall('verify',proof);sessionStorage.removeItem('ic38Payment');choose(id);await start(paper)}catch(error){alert(error.message)}
      }}).open()
    }catch(error){alert(error.message)}finally{button.disabled=false}
  }
}
async function packProfile(){
  try{
    const status=await packCall('status')
    const expiry=status.active?new Date(status.expires).toLocaleDateString('en-IN'):'No active pass'
    show('My profile','<p>IC-38 pack · '+expiry+'</p><button onclick="historyView()">Practice history on this device</button><button id="profileLogout">Sign out</button>')
    document.querySelector('#profileLogout').onclick=()=>{sessionStorage.removeItem('ic38Token');sessionStorage.removeItem('ic38Payment');choose(id)}
  }catch(error){alert(error.message)}
}
