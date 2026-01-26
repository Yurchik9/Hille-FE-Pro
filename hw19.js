const API_KEY = "e7314b89e329366a8ebf05243b4cabe9";
const CITY = "Lviv,UA";
const URL = `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&lang=uk&appid=${API_KEY}`;


const el = (tag, className, text) => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text) e.textContent = text;
  return e;
};

const widget = el("div", "weather");
const header = el("div", "header");
const dateEl = el("div");
const refreshBtn = el("button", "refresh", "⟳");

header.append(dateEl, refreshBtn);

const main = el("div", "main");
const tempEl = el("div", "temp", "--°C");
const icon = el("img");

main.append(tempEl, icon);

const desc = el("div");
const details = el("div", "details");
const humidity = el("div");
const pressure = el("div");
const wind = el("div");

details.append(humidity, pressure, wind);

widget.append(header, main, desc, details);
document.body.append(widget);

function updateDate() {
  dateEl.textContent = new Date().toLocaleString("uk-UA", {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit"
  });
}

async function loadWeather() {
  try {
    refreshBtn.textContent = "";

    const res = await fetch(URL);
    const data = await res.json();

    tempEl.textContent = `${Math.round(data.main.temp)}°C`;
    desc.textContent = data.weather[0].description;
    humidity.textContent = `Вологість: ${data.main.humidity}%`;
    pressure.textContent = `Тиск: ${data.main.pressure} hPa`;
    wind.textContent = `Вітер: ${data.wind.speed} м/с`;

    icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    updateDate();
  } catch (e) {
    desc.textContent = "Помилка завантаження даних";
    console.error(e);
  } finally {
    refreshBtn.textContent = "⟳";
  }
}

refreshBtn.addEventListener("click", loadWeather);

loadWeather();
