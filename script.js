const inputBx = document.getElementById('inputBx');
const list = document.getElementById('list');
const taskCounter = document.getElementById('taskCounter');

document.addEventListener('DOMContentLoaded', () => {
  const saved = JSON.parse(localStorage.getItem('tasks')) || [];
  saved.forEach(t => addItem(t.text, t.done));
  updateCounter();
});

inputBx.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') {
    const text = inputBx.value.trim();
    if (!text) return;
    addItem(text);
    inputBx.value = '';
  }
});

function addItem(text, done = false) {
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;
  li.appendChild(span);

  const del = document.createElement('i');
  li.appendChild(del);

  if (done) li.classList.add('done');

  li.addEventListener('click', () => {
    const wasDone = li.classList.contains('done');
    li.classList.toggle('done');
    saveTasks();
    updateCounter();

    if (!wasDone && li.classList.contains('done')) {
      triggerSmallFireworks();
      checkAllTasksDone();
    }
  });

  del.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    saveTasks();
    updateCounter();
  });

  list.appendChild(li);
  saveTasks();
  updateCounter();
}

function saveTasks() {
  const tasks = Array.from(list.querySelectorAll('li')).map(li => ({
    text: li.querySelector('.task-text')?.textContent ?? '',
    done: li.classList.contains('done')
  }));
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateCounter() {
  const total = list.querySelectorAll('li').length;
  const done = list.querySelectorAll('li.done').length;
  taskCounter.textContent = `Tasks: ${total} | Done: ${done}`;
}

function checkAllTasksDone() {
  const items = list.querySelectorAll('li');
  if (items.length > 0 && Array.from(items).every(li => li.classList.contains('done'))) {
    setTimeout(bigFireworks, 250);
  }
}

function triggerSmallFireworks() {
  fireworksBurst({ count: 18, minDist: 120, maxDist: 240, size: 8, duration: 900 });
}

function bigFireworks() {
  fireworksBurst({ count: 45, minDist: 220, maxDist: 420, size: 10, duration: 1300 });
}

function fireworksBurst({ count, minDist, maxDist, size, duration }) {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < count; i++) {
    createParticle(cx, cy, rand(minDist, maxDist), size, duration);
  }
}

function createParticle(cx, cy, distance, size, duration) {
  const el = document.createElement('div');
  el.style.position = 'fixed';
  el.style.left = cx + 'px';
  el.style.top = cy + 'px';
  el.style.width = size + 'px';
  el.style.height = size + 'px';
  el.style.borderRadius = '50%';
  el.style.pointerEvents = 'none';
  el.style.zIndex = '9999';
  el.style.background = `hsl(${Math.random() * 360}, 100%, 55%)`;

  document.body.appendChild(el);

  const angle = Math.random() * Math.PI * 2;
  const dx = Math.cos(angle) * distance;
  const dy = Math.sin(angle) * distance;

  el.animate(
    [
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.9)`, opacity: 0 }
    ],
    { duration, easing: 'cubic-bezier(.2,.6,.2,1)' }
  );

  setTimeout(() => el.remove(), duration);
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}
