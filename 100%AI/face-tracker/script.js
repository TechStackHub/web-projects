const eyes = document.querySelectorAll('.eye');
const pupils = document.querySelectorAll('.pupil');
const face = document.querySelector('.face');

function movePupil(event) {
  const faceRect = face.getBoundingClientRect();
  const mouseX = event.clientX;
  const mouseY = event.clientY;

  eyes.forEach((eye, i) => {
    const eyeRect = eye.getBoundingClientRect();
    const centerX = eyeRect.left + eyeRect.width / 2;
    const centerY = eyeRect.top + eyeRect.height / 2;
    const dx = mouseX - centerX;
    const dy = mouseY - centerY;
    const angle = Math.atan2(dy, dx);
    const maxDist = 16; // max pupil movement in px
    const dist = Math.min(maxDist, Math.hypot(dx, dy));
    const pupilX = Math.cos(angle) * dist;
    const pupilY = Math.sin(angle) * dist;
    pupils[i].style.transform = `translate(${pupilX}px, ${pupilY}px)`;
  });
}

document.addEventListener('mousemove', movePupil);
