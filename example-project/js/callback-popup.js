const overlay = document.querySelector('.overlay');
const popupBtnOpen = document.querySelector('.callback-popup-btn-open');
const popupBtnClose = document.querySelector('.callback-popup-btn-close');

const togglePopup = () => overlay.classList.toggle('hidden');

popupBtnOpen.addEventListener('click', togglePopup);
popupBtnClose.addEventListener('click', togglePopup);
