// Simple interaction: smooth scroll and contact form handling
document.addEventListener('DOMContentLoaded',()=>{
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click',(e)=>{
			const href=a.getAttribute('href')
			if(href.length>1){
				e.preventDefault()
				document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'})
			}
		})
	})

	const form=document.getElementById('contactForm')
	if(form){
		form.addEventListener('submit',async (e)=>{
			e.preventDefault()
			const data=new FormData(form)
			const payload=Object.fromEntries(data.entries())
			// Minimal feedback — replace with real endpoint as needed
			const btn=form.querySelector('button')
			const orig=btn.innerText
			btn.innerText='Sending...'
			setTimeout(()=>{btn.innerText='Sent!'; setTimeout(()=>{btn.innerText=orig; form.reset()},1500)},900)
			console.log('Contact payload',payload)
		})
	}
})

