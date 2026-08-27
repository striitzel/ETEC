const tabs = document.querySelectorAll('.tab');
const periods = document.querySelectorAll('.period');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(btn => btn.classList.remove('active'));
    periods.forEach(period => period.classList.remove('active'));

    tab.classList.add('active');
    document.getElementById(tab.dataset.period).classList.add('active');
  });
});
