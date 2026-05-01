// Countdown — Event Timer
let targetDate, startDate, interval, eventName;
let saved = JSON.parse(localStorage.getItem('countdowns') || '[]');

function startCountdown() {
    eventName = document.getElementById('event-name').value.trim() || 'Event';
    const dateStr = document.getElementById('event-date').value;
    if (!dateStr) { alert('Please set a date'); return; }
    targetDate = new Date(dateStr);
    startDate = new Date();
    
    // Save
    const exists = saved.find(s => s.name === eventName);
    if (!exists) { saved.push({name: eventName, date: dateStr}); localStorage.setItem('countdowns', JSON.stringify(saved)); renderSaved(); }

    document.querySelector('.setup').classList.add('hidden');
    document.getElementById('timer-display').classList.remove('hidden');
    document.getElementById('event-title').textContent = eventName;

    clearInterval(interval);
    tick();
    interval = setInterval(tick, 1000);
}

function tick() {
    const now = new Date();
    const diff = targetDate - now;
    if (diff <= 0) { clearInterval(interval); document.getElementById('event-title').textContent = '🎉 ' + eventName + ' is here!'; return; }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2,'0');
    document.getElementById('hours').textContent = String(hours).padStart(2,'0');
    document.getElementById('mins').textContent = String(mins).padStart(2,'0');
    document.getElementById('secs').textContent = String(secs).padStart(2,'0');

    const total = targetDate - startDate;
    const elapsed = now - startDate;
    document.getElementById('progress').style.width = `${Math.min(100, elapsed / total * 100)}%`;
    document.getElementById('meta').textContent = `${targetDate.toLocaleDateString('en',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}`;
}

function resetCountdown() {
    clearInterval(interval);
    document.querySelector('.setup').classList.remove('hidden');
    document.getElementById('timer-display').classList.add('hidden');
}

function loadSaved(s) {
    document.getElementById('event-name').value = s.name;
    document.getElementById('event-date').value = s.date;
    startCountdown();
}

function renderSaved() {
    document.getElementById('saved-list').innerHTML = saved.map(s =>
        `<div class="saved-item" onclick='loadSaved(${JSON.stringify(s)})'><span>${s.name}</span><span style="color:var(--text3)">${new Date(s.date).toLocaleDateString()}</span></div>`
    ).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    // Default to New Year
    const ny = new Date(new Date().getFullYear() + 1, 0, 1);
    document.getElementById('event-date').value = ny.toISOString().slice(0, 16);
    renderSaved();
});
