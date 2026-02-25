function createCalendar() {
  const calendar = document.getElementById("calendar");
  calendar.innerHTML = '';

  let table = document.createElement('table');
  table.border = "1";

  const dayWeek = ["понеділок", "вівторок", "середа", "четвер", "п'ятниця", "субота", "неділя"];
  let headerR = document.createElement('tr');

  for (let i = 0; i < dayWeek.length; i++) {
    let th = document.createElement('th');
    th.textContent = dayWeek[i];

    if (i === 5 || i === 6) {
      th.style.color = "white";
      th.style.backgroundColor = "#a3487a";
    }
    headerR.append(th);
  }
  table.append(headerR);

  let now = new Date();
  let year = now.getFullYear();
  let month = now.getMonth();
  let today = now.getDate();

  const holidays = [
    { day: 1, month: 0, name: "Новий рік" },
    { day: 7, month: 0, name: "Різдво Христове" },
    { day: 8, month: 2, name: "Міжнародний жіночий день" },
    { day: 1, month: 4, name: "День праці" },
    { day: 9, month: 4, name: "День перемоги" },
    { day: 28, month: 5, name: "День Конституції України" },
    { day: 24, month: 7, name: "День Незалежності України" },
    { day: 14, month: 9, name: "День захисників і захисниць України" },
    { day: 25, month: 11, name: "Різдво Христове (25 грудня)" }
  ];

  const months = [
    "Січень", "Лютий", "Березень", "Квітень",
    "Травень", "Червень", "Липень", "Серпень",
    "Вересень", "Жовтень", "Листопад", "Грудень"
  ];

  let title = document.createElement("h1");
  title.textContent = months[month] + " " + year;
  calendar.appendChild(title);

  let firstDay = new Date(year, month, 1);
  let startDay = firstDay.getDay();
  startDay = startDay === 0 ? 6 : startDay - 1;

  let dayInMonth = new Date(year, month + 1, 0).getDate();

  let row = document.createElement("tr");

  for (let i = 0; i < startDay; i++) {
    row.append(document.createElement("td"));
  }

  for (let d = 1; d <= dayInMonth; d++) {
    if ((startDay + d - 1) % 7 === 0 && d !== 1) {
      table.append(row);
      row = document.createElement("tr");
    }

    let td = document.createElement("td");
    td.textContent = d;

    let dayOfWeek = (startDay + d - 1) % 7;

    if (dayOfWeek === 5 || dayOfWeek === 6) {
      td.style.color = "white";
      td.style.backgroundColor = "#a3487a";
    }

    let holiday = holidays.find(h => h.day === d && h.month === month);

    if (holiday) {
      td.style.color = "white";
      td.style.fontWeight = "bold";
      td.style.backgroundColor = "#947b38";
      td.title = holiday.name;

      if (d === today) {
        setTimeout(() => {
          alert("Сьогодні державне свято: " + holiday.name + " 🇺🇦");
        }, 100);
      }
    }

    if (d === today) {
      td.style.backgroundColor = "#73e673";
      td.style.fontWeight = "bold";
    }

    row.append(td);
  }

  table.append(row);
  calendar.appendChild(table);
}
createCalendar();