let currentDate = new Date();
let events = JSON.parse(localStorage.getItem('calendarEvents')) || {};

const monthYear = document.getElementById('monthYear');
const calendarBody = document.getElementById('calendarBody');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const eventDateInput = document.getElementById('eventDate');
const eventTextInput = document.getElementById('eventText');
const saveEventBtn = document.getElementById('saveEvent');

function renderCalendar(date) {
  calendarBody.innerHTML = '';
  const year = date.getFullYear();
  const month = date.getMonth();
  monthYear.textContent = date.toLocaleDateString('default', { month: 'long', year: 'numeric' });
  
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  
  let startDay = firstDay.getDay();
  let totalDays = lastDay.getDate();
  
  let row = document.createElement('tr');
  // Fill empty cells before first day
  for (let i = 0; i < startDay; i++) {
    const cell = document.createElement('td');
    row.appendChild(cell);
  }
  
  for (let day = 1; day <= totalDays; day++) {
    if ((startDay + day - 1) % 7 === 0 && day !== 1) {
      calendarBody.appendChild(row);
      row = document.createElement('tr');
    }
    
    const cell = document.createElement('td');
    let fullDate = new Date(year, month, day).toISOString().slice(0, 10);
    cell.textContent = day;
    
    if (events[fullDate]) {
      cell.classList.add('event');
      cell.title = events[fullDate];
    }
    if (isToday(year, month, day)) {
      cell.classList.add('today');
    }
    
    // Click to edit event for that date
    cell.addEventListener('click', () => {
      eventDateInput.value = fullDate;
      eventTextInput.value = events[fullDate] || '';
      eventTextInput.focus();
    });
    
    row.appendChild(cell);
  }
  // Fill remaining cells in last row
  while (row.children.length < 7) {
    row.appendChild(document.createElement('td'));
  }
  calendarBody.appendChild(row);
}

function isToday(y, m, d) {
  const today = new Date();
  return y === today.getFullYear() && m === today.getMonth() && d === today.getDate();
}

prevMonthBtn.addEventListener('click', () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar(currentDate);
});

nextMonthBtn.addEventListener('click', () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar(currentDate);
});

saveEventBtn.addEventListener('click', () => {
  const date = eventDateInput.value;
  const text = eventTextInput.value.trim();
  if (!date) {
    alert('Please select a date.');
    return;
  }
  if (text) {
    events[date] = text;
  } else {
    delete events[date];
  }
  localStorage.setItem('calendarEvents', JSON.stringify(events));
  renderCalendar(currentDate);
  eventTextInput.value = '';
});

renderCalendar(currentDate);