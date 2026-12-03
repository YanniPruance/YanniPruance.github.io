const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = '☰';
}));

const searchForm = document.getElementById('trip-search');
searchForm?.addEventListener('submit', event => {
  event.preventDefault();
  const destination = document.getElementById('destination').value;
  const duration = document.getElementById('duration').value;
  const style = document.getElementById('style').value;
  const cards = [...document.querySelectorAll('.package-card')];
  let count = 0;
  cards.forEach(card => {
    const matches = (destination === 'all' || card.dataset.destination === destination)
      && (duration === 'all' || card.dataset.duration === duration)
      && (style === 'all' || card.dataset.style === style);
    card.hidden = !matches;
    if (matches) count++;
  });
  document.getElementById('no-results').hidden = count > 0;
  document.getElementById('tours').scrollIntoView({behavior:'smooth'});
});

document.getElementById('newsletter-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email');
  const message = document.getElementById('subscribe-message');
  if (!email.checkValidity()) { email.reportValidity(); return; }
  message.textContent = '感谢订阅！演示页面已收到你的邮箱输入。';
  message.style.color = '#d8e4a6';
  email.value = '';
});
