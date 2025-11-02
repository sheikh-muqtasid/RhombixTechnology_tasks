document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(anchor.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});


const text = "Sheikh Muqtasid";
let i = 0;
function type() {
  if (i < text.length) {
    document.querySelector('.typing').textContent += text.charAt(i);
    i++;
    setTimeout(type, 150);
  }
}
window.onload = type;

const hireBtn = document.getElementById('hireBtn');
hireBtn.addEventListener('click', () => {
  hireBtn.textContent = 'Thanks!';
  hireBtn.style.background = '#fff';
  hireBtn.style.color = '#000';
  setTimeout(() => {
    hireBtn.textContent = 'Hire Me';
    hireBtn.style.background = '#00ffff';
    hireBtn.style.color = '#000';
  }, 2000);
});

const sections = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  sections.forEach(section => {
    const pos = section.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      section.classList.add('visible');
    }
  });
});
