const popup = document.getElementById('popup');
const claimButtons = document.querySelectorAll('.reward-card button');
const closeBtn = document.querySelector('.close-popup');

claimButtons.forEach(button => {
  button.addEventListener('click', () => {
    popup.style.display = 'flex';
  });
});

closeBtn.addEventListener('click', () => {
  popup.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === popup) {
    popup.style.display = 'none';
  }
});
