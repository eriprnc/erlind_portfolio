const form = document.querySelector('#search');
const status = document.querySelector('#status');
const places = document.querySelector('#places');
const weather = document.querySelector('#weather');
let activeRequest;

async function request(endpoint, params, signal) {
  const response = await fetch(endpoint + '?' + new URLSearchParams(params), { signal });
  if (!response.ok) throw new Error('Weather service unavailable');
  return response.json();
}

function begin(message) {
  activeRequest?.abort();
  activeRequest = new AbortController();
  status.textContent = message;
  weather.hidden = true;
  return activeRequest.signal;
}

const descriptions = Object.fromEntries([
  [[0], 'Αίθριος'],
  [[1, 2, 3], 'Συννεφιά'],
  [[45, 48], 'Ομίχλη'],
  [[51, 53, 55, 56, 57], 'Ψιλόβροχο'],
  [[61, 63, 65, 66, 67, 80, 81, 82], 'Βροχή'],
  [[71, 73, 75, 77, 85, 86], 'Χιόνι'],
  [[95, 96, 99], 'Καταιγίδα'],
].flatMap(([codes, label]) => codes.map(code => [code, label])));
const describe = code => descriptions[code] ?? 'Άγνωστες συνθήκες';
const degrees = value => Number.isFinite(value) ? Math.round(value) + '°' : '—';
const placeName = place => [...new Set([place.name, place.admin1, place.country].filter(Boolean))].join(', ');
const weekday = new Intl.DateTimeFormat('el-GR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });

async function showWeather(place) {
  const signal = begin('Φόρτωση πρόγνωσης…');
  try {
    const data = await request('https://api.open-meteo.com/v1/forecast', {
      latitude: place.latitude,
      longitude: place.longitude,
      current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m',
      daily: 'temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max',
      timezone: 'auto',
      forecast_days: 7,
    }, signal);
    if (signal.aborted) return;
    const { current, daily } = data;
    document.querySelector('#location').textContent = placeName(place);
    document.querySelector('#temperature').textContent = degrees(current.temperature_2m) + 'C';
    document.querySelector('#conditions').textContent = [
      describe(current.weather_code),
      'Αίσθηση ' + degrees(current.apparent_temperature),
      'Άνεμος ' + (Number.isFinite(current.wind_speed_10m) ? Math.round(current.wind_speed_10m) + ' km/h' : '—'),
    ].join(' · ');
    const days = daily.time.map((date, index) => {
      const row = document.createElement('li');
      const heading = document.createElement('strong');
      heading.textContent = weekday.format(new Date(date + 'T12:00:00Z'));
      const details = document.createElement('div');
      details.textContent = degrees(daily.temperature_2m_max[index]) + ' / ' + degrees(daily.temperature_2m_min[index]);
      const rain = document.createElement('small');
      const chance = daily.precipitation_probability_max[index];
      rain.textContent = describe(daily.weather_code[index]) + (Number.isFinite(chance) ? ' · ' + chance + '% υετός' : '');
      row.append(heading, details, rain);
      return row;
    });
    document.querySelector('#forecast').replaceChildren(...days);
    weather.hidden = false;
    status.textContent = '';
  } catch {
    if (!signal.aborted) status.textContent = 'Η πρόγνωση δεν φορτώθηκε. Επίλεξε ξανά την πόλη ή δοκίμασε αργότερα.';
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const city = form.elements.city.value.trim();
  if (city.length < 2) {
    status.textContent = 'Γράψε τουλάχιστον δύο χαρακτήρες.';
    return;
  }
  const signal = begin('Αναζήτηση πόλης…');
  places.replaceChildren();
  try {
    const data = await request('https://geocoding-api.open-meteo.com/v1/search', { name: city, language: 'el', count: 6 }, signal);
    if (signal.aborted) return;
    const results = data.results ?? [];
    status.textContent = results.length ? 'Επίλεξε πόλη.' : 'Δεν βρέθηκε πόλη. Δοκίμασε με λατινικούς χαρακτήρες.';
    for (const place of results) {
      const button = document.createElement('button');
      button.className = 'secondary';
      button.textContent = placeName(place);
      button.addEventListener('click', () => showWeather(place));
      places.append(button);
    }
    if (results.length === 1) showWeather(results[0]);
  } catch {
    if (!signal.aborted) status.textContent = 'Η αναζήτηση δεν ολοκληρώθηκε. Έλεγξε τη σύνδεσή σου και δοκίμασε ξανά.';
  }
});
