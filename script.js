let events = JSON.parse(localStorage.getItem('events')) || [];

function renderEvents(filter = '') {
  const eventList = document.getElementById('eventList');
  eventList.innerHTML = '';

  events
    .filter(event => event.title.toLowerCase().includes(filter.toLowerCase()))
    .forEach((event, index) => {
      const eventItem = document.createElement('div');
      eventItem.className = 'event';
      eventItem.innerHTML = `
        <h3>${event.title}</h3>
        <p><strong>Date:</strong> ${event.date}</p>
        <p><strong>Time:</strong> ${event.time}</p>
        <p>${event.description}</p>
        <div class="event-buttons">
          <button onclick="editEvent(${index})">✏️ Edit</button>
          <button onclick="deleteEvent(${index})">🗑️ Delete</button>
        </div>
      `;
      eventList.appendChild(eventItem);
    });
}

document.getElementById('eventForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const description = document.getElementById('description').value;

  if (this.dataset.editIndex) {
    events[this.dataset.editIndex] = { title, date, time, description };
    delete this.dataset.editIndex;
  } else {
    events.push({ title, date, time, description });
  }

  localStorage.setItem('events', JSON.stringify(events));
  renderEvents();
  this.reset();
});

function deleteEvent(index) {
  if (confirm("Are you sure you want to delete this event?")) {
    events.splice(index, 1);
    localStorage.setItem('events', JSON.stringify(events));
    renderEvents();
  }
}

function editEvent(index) {
  const event = events[index];
  document.getElementById('title').value = event.title;
  document.getElementById('date').value = event.date;
  document.getElementById('time').value = event.time;
  document.getElementById('description').value = event.description;
  document.getElementById('eventForm').dataset.editIndex = index;
}

document.getElementById('searchInput').addEventListener('input', function () {
  renderEvents(this.value);
});

renderEvents();
