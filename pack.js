async function packCall(action,fields={}){
  const res=await fetch('/api/pack',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...fields})})
  const data=await res.json().catch(()=>({}))
  if(!res.ok)throw Error(data.error||'Please retry.')
  return data
}
async function passStatus(){
  const pending=sessionStorage.getItem('ic38Payment')
  if(pending){
    await packCall('verify',JSON.parse(pending))
    sessionStorage.removeItem('ic38Payment')
  }
  return packCall('status')
}
async function showPlans(){
  show('IC-38 access plans','<p>One free Mock 1 attempt per Google account. Both passes include 14 practice tests, a bonus Mock 16 and unlimited online attempts in English and Hindi.</p><button class="option" data-plan="short">45 days · ₹99</button><button class="option" data-plan="annual">365 days · ₹599</button><p id="planStatus" role="status"></p>')
  const status=document.querySelector('#planStatus')
  const buttons=Array.from(modal.querySelectorAll('[data-plan]'))
  buttons.forEach(button=>button.disabled=true)
  try{
    const config=await packCall('config')
    if(!config.ready){status.textContent='Purchases open soon.';return}
    if(student){
      const pass=await passStatus()
      if(pass.active){status.textContent='Pass active until '+new Date(pass.expires).toLocaleDateString('en-IN');return}
    }
    status.textContent=config.mode==='test'?'Test checkout · simulated payment':'One-time payment'
    for(const button of buttons){
      button.disabled=false
      button.onclick=async()=>{
        if(!student){await googleLogin();return}
        buttons.forEach(b=>b.disabled=true)
        try{
          if(!window.Razorpay)await new Promise((resolve,reject)=>{
            const script=document.createElement('script')
            script.src='https://checkout.razorpay.com/v1/checkout.js'
            script.onload=resolve
            script.onerror=()=>reject(Error('Could not load checkout.'))
            document.head.append(script)
          })
          const order=await packCall('order',{plan:button.dataset.plan})
          if(order.active){await showPlans();return}
          new Razorpay({key:order.key,order_id:order.order,amount:order.amount,currency:'INR',name:'InsureMock India',description:button.textContent,handler:async payment=>{
            sessionStorage.setItem('ic38Payment',JSON.stringify({order:order.order,paymentId:payment.razorpay_payment_id,signature:payment.razorpay_signature}))
            try{await passStatus();await showPlans()}catch(error){status.textContent=error.message}
          }}).open()
        }catch(error){status.textContent=error.message}
        finally{buttons.forEach(b=>b.disabled=false)}
      }
    }
  }catch(error){status.textContent=error.message}
}
async function packPaper(paper,hi){
  const lang=hi?'hi':'en'
  if(!student){await googleLogin();return}
  if((await packCall('config')).ready && (await passStatus()).active)return packCall('paper',{paper,lang})
  if(paper===0){
    const result=await packCall('trial',{lang})
    if(Array.isArray(result))return result
  }
  await showPlans()
}
