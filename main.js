const lights = document.querySelectorAll('.light');
let current = 0;

function changeLight() {
  lights.forEach(light => light.classList.remove('active'));

  lights[current].classList.add('active');

  current = (current + 1) % lights.length;
}

changeLight(); // Boshlanishda yoqing
setInterval(changeLight, 2000); // Har 2 soniyada o'zgaradi
