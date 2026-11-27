(function () {
  const popup = document.getElementById('popup');
  const corner = document.getElementById('corner');
  const steps = Array.from(document.querySelectorAll('[data-step]'));
  const btnBack = document.getElementById('btn-back');
  const btnNext = document.getElementById('btn-next');
  const btnReopen = document.getElementById('btn-reopen');
  let current = 0;

  function show(i) {
    current = i;
    steps.forEach((s, idx) => { s.hidden = idx !== current; });
    btnBack.hidden = current === 0;
    btnNext.textContent = current === steps.length - 1 ? 'Enter' : 'Next';
  }

  function openPopup() {
    show(0);
    popup.hidden = false;
    corner.hidden = true;
    popup.focus();
  }

  function closePopup() {
    popup.hidden = true;
    corner.hidden = false;
    btnReopen.focus();
  }

  btnNext.addEventListener('click', () => {
    if (current < steps.length - 1) show(current + 1);
    else closePopup();
  });

  btnBack.addEventListener('click', () => {
    if (current > 0) show(current - 1);
  });

  btnReopen.addEventListener('click', openPopup);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !popup.hidden) closePopup();
  });

  openPopup();
})();
