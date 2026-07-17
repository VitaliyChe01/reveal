function isElementVisible(element) {
  const rect = element.getBoundingClientRect();
  
  const windowHeight = window.innerHeight;

  return rect.top < windowHeight && rect.bottom > 0;
}

function checkVisibility() {
  const reveals = document.querySelectorAll('.reveal');
  
  reveals.forEach(element => {
    if (isElementVisible(element)) {
      element.classList.add('reveal_active');
    } else {
      element.classList.remove('reveal_active');
    }
  });
}

window.addEventListener('scroll', checkVisibility);

window.addEventListener('resize', checkVisibility);

document.addEventListener('DOMContentLoaded', checkVisibility);