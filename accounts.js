let student
async function accountRequest(body) {
  const response = await fetch('/api/account-config', body ? {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)
  } : {})
  const result = await response.json()
  if (!response.ok) throw Error(result.error || 'Please try again.')
  student = result.user
  $('#signin').hidden = !!student
  $('#profile').hidden = !student
  return result
}
function profileView() {
  show('My profile','<h3 id="studentName"></h3><p id="studentEmail"></p><button id="logout">Sign out</button><p role="status"></p>')
  $('#studentName').textContent = student.name
  $('#studentEmail').textContent = student.email
  $('#logout').onclick = async () => {
    try {
      await accountRequest({action:'logout'})
      window.google?.accounts.id.disableAutoSelect()
      modal.close()
    } catch(error) { modal.querySelector('[role=status]').textContent = error.message }
  }
}
async function googleLogin() {
  show('Student account','<div id="googleButton"></div><p id="loginStatus" role="status">Opening Google sign-in…</p>')
  const status = $('#loginStatus')
  try {
    const {clientId} = await accountRequest()
    if (student) return profileView()
    if (!window.google?.accounts?.id) await new Promise((resolve,reject) => {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.onload = resolve
      script.onerror = () => reject(Error('Google sign-in could not load. Please try again.'))
      document.head.append(script)
    })
    google.accounts.id.initialize({client_id:clientId, callback:async ({credential}) => {
      try { await accountRequest({credential}); profileView() }
      catch(error) { status.textContent = error.message }
    }})
    google.accounts.id.renderButton($('#googleButton'),{type:'standard',text:'continue_with',size:'large'})
    status.textContent = ''
  } catch(error) { status.textContent = error.message }
}
$('#signin').onclick = googleLogin
$('#profile').onclick = async () => {
  try { await accountRequest(); if(student) profileView(); else await googleLogin() }
  catch(error) { alert(error.message) }
}
accountRequest().catch(()=>{})
