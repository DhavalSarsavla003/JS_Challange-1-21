const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const ampmEl    = document.getElementById('ampm');
const greetingEl = document.getElementById('greeting');
const dateEl    = document.getElementById('date');

const pad = (n) => String(n).padStart(2, '0');

const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['January','February','March','April','May','June',
                'July','August','September','October','November','December'];

function getGreeting(h) {
    if (h >= 5  && h < 12) return 'Good Morning ☀️';
    if (h >= 12 && h < 17) return 'Good Afternoon 🌤️';
    if (h >= 17 && h < 21) return 'Good Evening 🌆';
    return 'Good Night 🌙';
}

function updateClock() {
    const now  = new Date();
    const h24  = now.getHours();
    const h12  = h24 % 12 || 12;
    const mins = now.getMinutes();
    const secs = now.getSeconds();

    hoursEl.textContent   = pad(h12);
    minutesEl.textContent = pad(mins);
    secondsEl.textContent = pad(secs);
    ampmEl.textContent    = h24 >= 12 ? 'PM' : 'AM';

    greetingEl.textContent = getGreeting(h24);

    dateEl.textContent = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${pad(now.getDate())} ${now.getFullYear()}`;
}

updateClock();
setInterval(updateClock, 1000);