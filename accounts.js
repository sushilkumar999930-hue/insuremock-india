let studentClient
async function accountClient(){
  if(studentClient)return studentClient
  const response=await fetch('/api/account-config')
  const settings=await response.json()
  if(!response.ok)throw Error(settings.error)
  studentClient=supabase.createClient(settings.url,settings.key,{auth:{storageKey:'insuremock-student'}})
  studentClient.auth.onAuthStateChange((event,session)=>accountButtons(!!session))
  return studentClient
}
function accountButtons(signedIn){
  $('#signin').hidden=signedIn
  $('#signup').hidden=signedIn
  $('#profile').hidden=!signedIn
}
function accountForm(signup){
  const title=signup?'Create your profile':'Sign in'
  show(title,'<form id="accountForm">'+(signup?'<label>Name<input name="studentName" autocomplete="name" required maxlength="80"></label>':'')+'<label>Email<input name="email" type="email" autocomplete="email" required></label><label>Password<input name="password" type="password" autocomplete="'+(signup?'new-password':'current-password')+'" '+(signup?'minlength="8"':'')+' required></label><button class="primary">'+title+'</button><p role="status"></p></form><button id="switchForm">'+(signup?'Already registered? Sign in':'New here? Sign up')+'</button>')
  $('#switchForm').onclick=()=>accountForm(!signup)
  $('#accountForm').onsubmit=async event=>{
    event.preventDefault()
    const form=event.target, fields=new FormData(form), submit=form.querySelector('button')
    submit.disabled=true
    try{
      const auth=(await accountClient()).auth
      const credentials={email:fields.get('email').trim(),password:fields.get('password')}
      const result=signup?await auth.signUp({...credentials,options:{emailRedirectTo:location.origin,data:{name:fields.get('studentName').trim()}}}):await auth.signInWithPassword(credentials)
      if(result.error)throw result.error
      if(result.data.session)await studentProfile()
      else form.querySelector('[role=status]').textContent='Check your email to confirm your account, then sign in.'
    }catch(error){form.querySelector('[role=status]').textContent=error.message}
    finally{submit.disabled=false}
  }
}
async function studentProfile(){
  try{
    const auth=(await accountClient()).auth
    const {data,error}=await auth.getUser()
    if(error||!data.user){accountForm(false);return}
    show('My profile','<p id="studentEmail"></p><form id="accountForm"><label>Name<input name="studentName" required maxlength="80" autocomplete="name"></label><button class="primary">Save name</button><p role="status"></p></form><button id="logout">Sign out</button>')
    $('#studentEmail').textContent=data.user.email
    const form=$('#accountForm')
    form.elements.studentName.value=data.user.user_metadata.name||''
    form.onsubmit=async event=>{
      event.preventDefault()
      const {error}=await auth.updateUser({data:{name:form.elements.studentName.value.trim()}})
      form.querySelector('[role=status]').textContent=error?error.message:'Profile saved.'
    }
    $('#logout').onclick=async()=>{
      const {error}=await auth.signOut({scope:'local'})
      if(error)form.querySelector('[role=status]').textContent=error.message
      else modal.close()
    }
  }catch(error){alert(error.message)}
}
$('#signin').onclick=()=>accountForm(false)
$('#signup').onclick=()=>accountForm(true)
$('#profile').onclick=studentProfile
accountClient().catch(()=>accountButtons(false))
