const photos = [
  ['horizonte', 'O sol entre as montanhas', 'Sol no horizonte visto da cama, além do deck de madeira'],
  ['piscina', 'Café à beira da piscina', 'Mesa de café junto à piscina, com rede e montanhas ao fundo'],
  ['varanda', 'A vista da varanda', 'Piscina e varanda abertas para as montanhas ao entardecer'],
  ['cafe', 'Manhã no jardim', 'Mesa de café com frutas diante do jardim da pousada']
];
let current = 0;
function changePhoto(step) {
  current = (current + step + photos.length) % photos.length;
  const [file, caption, alt] = photos[current];
  const image = document.querySelector('#scene');
  image.src = 'assets/' + file + '.jpg';
  image.alt = alt;
  document.querySelector('#caption').textContent = caption;
}
document.querySelector('#next').onclick = () => changePhoto(1);
document.querySelector('#prev').onclick = () => changePhoto(-1);
const room = document.querySelector('#room');
for (const link of document.querySelectorAll('[data-room]')) {
  link.onclick = () => { room.value = link.dataset.room; };
}
const arrival = document.querySelector('#arrival');
const departure = document.querySelector('#departure');
function localDate(date) {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}
function updateDates() {
  arrival.min = localDate(new Date());
  const earliest = new Date((arrival.value || arrival.min) + 'T12:00:00');
  earliest.setDate(earliest.getDate() + 1);
  departure.min = localDate(earliest);
  if (departure.value && departure.value < departure.min) departure.value = '';
}
updateDates();
arrival.addEventListener('input', updateDates);
document.querySelector('#inquiry').addEventListener('submit', event => {
  event.preventDefault();
  updateDates();
  if (!event.currentTarget.reportValidity()) return;
  const format = value => value.split('-').reverse().join('/');
  const message = 'Olá! Gostaria de consultar disponibilidade de ' + format(arrival.value) + ' a ' + format(departure.value) + '. Acomodação: ' + room.value + '.';
  window.location.assign('https://wa.me/5588992901075?text=' + encodeURIComponent(message));
});
