const byId = id => document.getElementById(id);
const fields = ['km','rate','price'].map(byId);
const key = 'calculadora-viajes:' + new URL('./', location.href).pathname;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved) {
    fields.forEach((field,i) => field.value = saved.values[i]);
    if (saved.trip === '2') document.querySelector('[value="2"]').checked = true;
  }
} catch {}

const number = new Intl.NumberFormat('es-ES',{maximumFractionDigits:2});
const money = new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'});
function update() {
  const trip = document.querySelector(':checked').value;
  const values = fields.map(field => field.value.trim());
  const [km,rate,price] = values.map((value,i) => {
    const n = Number(value.replace(',','.'));
    const valid = /^(?:\d+[.,]?\d*|[.,]\d+)$/.test(value) && n <= 999999999;
    fields[i].setAttribute('aria-invalid', !valid);
    return valid ? n : NaN;
  });
  const distance = km * trip;
  const litres = distance * rate / 100;
  const cost = litres * price;
  byId('distance').textContent = isFinite(distance) ? number.format(distance)+' km' : '—';
  byId('litres').textContent = isFinite(litres) ? number.format(litres)+' L' : '—';
  byId('cost').textContent = isFinite(cost) ? money.format(cost) : '—';
  byId('cost').style.fontSize = cost >= 10000 ? '32px' : '';
  byId('error').textContent = isFinite(cost) ? '' : 'Introduce números entre 0 y 999999999, sin separar los miles.';
  byId('save').textContent = '';
  if (isFinite(cost)) {
    try {
      localStorage.setItem(key,JSON.stringify({values,trip}));
      byId('save').textContent = 'Datos guardados en este dispositivo';
    } catch { byId('save').textContent = 'No se pudieron guardar los datos'; }
  }
}
document.addEventListener('input',update);
update();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js',{scope:'./'})
    .then(() => navigator.serviceWorker.ready)
    .then(reg => {
      if (reg.scope === new URL('./',location.href).href)
        byId('offline').textContent = '✓ Disponible sin conexión';
    }).catch(() => byId('offline').textContent = 'Modo sin conexión no disponible');
}
