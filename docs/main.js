const get=id=>document.getElementById(id)
function menuState(open){
 get('menu').setAttribute('aria-expanded',open)
}
get('menu').onclick=()=>menuState(get('menu').getAttribute('aria-expanded')==='false')
get('nav').onclick=()=>menuState(false)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&get('menu').getAttribute('aria-expanded')==='true'){menuState(false);get('menu').focus()}
})
document.querySelectorAll('.group').forEach(group=>{
 const controls=[...group.querySelectorAll('button')]
 const show=id=>controls.forEach(b=>{
 const panel=get(b.getAttribute('aria-controls'))
 panel.hidden=panel.id!==id
 b.setAttribute('aria-expanded',!panel.hidden)
 })
 const catalog=group.classList.contains('catalog')
 controls.forEach(b=>b.onclick=()=>{
 const id=b.getAttribute('aria-expanded')==='true'?'':b.getAttribute('aria-controls')
 show(id)
 if(catalog){
 try{history.replaceState(null,'',id?'#'+id:location.pathname)}catch{}
 if(b.getBoundingClientRect().top<0)b.scrollIntoView()
 }
 })
 if(catalog){
 function restore(){
 const id=location.hash.slice(1)
 if(!controls.some(b=>b.getAttribute('aria-controls')===id))return
 show(id)
 const heading=get(id).previousElementSibling
 let saved
 try{saved=JSON.parse(sessionStorage.getItem('card'));sessionStorage.removeItem('card')}catch{}
 const card=saved&&get(saved.id)
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
 if(card&&get(id).contains(card)){card.focus({preventScroll:true});scrollTo(0,saved.y)}
 else heading.scrollIntoView()
 }))
 }
 restore()
 window.addEventListener('hashchange',restore)
 group.querySelectorAll('.card').forEach(a=>a.onclick=()=>{
 try{sessionStorage.setItem('card',JSON.stringify({id:a.id,y:scrollY}))}catch{}
 })
 }
})
const form=document.querySelector('form')
if(form)form.onsubmit=e=>{
 e.preventDefault()
 let first
 const values=[...form.querySelectorAll('input,textarea')].map(f=>{
 const v=f.value.trim()
 const error=!v?'Please enter your '+f.id+'.':!f.validity.valid?'Enter a valid email address.':''
 f.nextElementSibling.textContent=error
 f.setAttribute('aria-invalid',!!error)
 if(error&&!first)first=f
 return v
 })
 if(first){first.focus();return}
 const [name,email,subject,message]=values
 const draft=document.querySelector('[href^="mailto:"]').href+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message+'\n\n'+name+'\n'+email)
 const status=form.querySelector('[role=status]')
 status.textContent='Send the draft in your email app. If it didn’t open, email himanshudhabhai98@gmail.com.'
 location.href=draft
}
