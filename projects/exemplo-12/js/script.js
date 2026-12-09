// Smooth scroll for nav links
document.querySelectorAll('.nav__list a').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault()
    const targetId = link.getAttribute('href')
    document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' })
    navIcon.classList.remove('active')
    navOverlay.classList.remove('active')
    navList.classList.remove('active')
  })
})

// Menu toggle
const navIcon = document.querySelector('.nav__icon')
const navOverlay = document.querySelector('.nav__overlay')
const navList = document.querySelector('.nav__list')

navIcon?.addEventListener('click', () => {
  navIcon.classList.toggle('active')
  navOverlay.classList.toggle('active')
  navList.classList.toggle('active')
})

// Section scroll animations
const sections = document.querySelectorAll('.section')

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        sectionObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
)

sections.forEach((section) => {
  sectionObserver.observe(section)
})