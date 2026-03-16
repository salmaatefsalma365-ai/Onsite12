const input = document.getElementById('quantity');
const btnPlus = document.querySelector('.btn-plus');
const btnMinus = document.querySelector('.btn-minus');

btnPlus.addEventListener('click', () => {
  input.value = parseInt(input.value) + 1;
});

btnMinus.addEventListener('click', () => {
  if (parseInt(input.value) > 1) {
    input.value = parseInt(input.value) - 1;
  }
});