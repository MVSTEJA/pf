/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
        navToggle.setAttribute('aria-expanded', 'true')
        navClose.focus()
    })
}

/*===== MENU HIDDEN =====*/
const closeMenu = () =>{
    navMenu.classList.remove('show-menu')
    navToggle.setAttribute('aria-expanded', 'false')
}

/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        closeMenu()
        navToggle.focus()
    })
}

document.addEventListener('keydown', (e) =>{
    if(e.key === 'Escape' && navMenu.classList.contains('show-menu')){
        closeMenu()
        navToggle.focus()
    }
})

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

// When we click on each nav__link, we remove the show-menu class
navLink.forEach(n => n.addEventListener('click', closeMenu))

/*=============== SHADOW HEADER ===============*/
const shadowHeader = () =>{
   const header = document.getElementById('header')
   // When the scroll is greater than 50 viewport height, add the shadow-header class to the header tag
   this.scrollY >= 50 ? header.classList.add('shadow-header') 
                      : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== EMAIL JS ===============*/
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

const sendEmail = (e) =>{
   e.preventDefault()

   // serviceID - templateID - #form - publicKey
   emailjs.sendForm('service_zm87hzz','template_u59phzw','#contact-form','8eKE9Z4Q0co5Yz5Pq')
      .then(() =>{
         // Show sent message
         contactMessage.textContent = 'Message sent successfully ✅'

         // Remove message after five seconds
         setTimeout(() =>{
            contactMessage.textContent = ''
         }, 5000)

         // Clear input fields
         contactForm.reset()

      }, () =>{
         // Show error message
         contactMessage.textContent = 'Message not sent. Please email mvs.teja91@gmail.com instead ❌'
      })
}

contactForm.addEventListener('submit', sendEmail)

/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () =>{
	const scrollUp = document.getElementById('scroll-up')
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
	this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						: scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')
    
const scrollActive = () =>{
  	const scrollDown = window.scrollY

	sections.forEach(current =>{
		const sectionHeight = current.offsetHeight,
			  sectionTop = current.offsetTop - 58,
			  sectionId = current.getAttribute('id'),
			  sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

		if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
			sectionsClass.classList.add('active-link')
		}else{
			sectionsClass.classList.remove('active-link')
		}                                                    
	})
}
window.addEventListener('scroll', scrollActive)

/*=============== DARK LIGHT THEME ===============*/ 
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

// We validate if the user previously chose a topic
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}

// Tell assistive technology whether the dark theme is on
const updateThemeState = () => themeButton.setAttribute('aria-pressed', getCurrentTheme() === 'dark')
updateThemeState()

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
    updateThemeState()
})

/*=============== SCROLL REVEAL ANIMATION ===============*/
// Skipped for visitors who prefer reduced motion
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   const sr = ScrollReveal({
      distance: '60px',
      duration: 1000,
      delay: 100,
      // reset: true // Animations repeat
   })

   // Photos wait for their image to load, so the slide is always visible
   document.querySelectorAll('.home__perfil, .about__image').forEach(photo =>{
      const img = photo.querySelector('.home__img, .about__img')
      const slideIn = () =>{
         photo.style.visibility = ''
         sr.reveal(photo, {origin: 'right'})
      }

      if(img.complete){
         slideIn()
      }else{
         photo.style.visibility = 'hidden'
         img.addEventListener('load', slideIn, {once: true})
         img.addEventListener('error', slideIn, {once: true})
      }
   })

   sr.reveal(`.contact__mail`, {origin: 'right'})
   sr.reveal(`.home__name, .home__info, 
              .about__container .section__title-1, .about__info, 
              .contact__social, .contact__data`, {origin: 'left'})
   sr.reveal(`.work__item, .projects__card`, {origin: 'top', interval: 100})
}
