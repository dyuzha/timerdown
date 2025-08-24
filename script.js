let timeConverter = {
  difference: 0,

  setDifference(milliseconds) {
    this.difference = milliseconds
    return this;
  },

  days() {
    return Math.floor(this.difference / (1000 * 60 * 60 * 24));
  },
  hours() {
    return Math.floor(this.difference % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
  },
  minutes() {
    return Math.floor((this.difference % (1000 * 60 * 60)) / (1000 * 60));
  },
  seconds() {
    return Math.floor((this.difference % (1000 * 60)) / 1000);
  },
  isExpired() {
    return this.difference <= 0;
  },
}


let targetDateInTimezone;
let interval;
const timezones = {
  moscow: 3,
  london: 0,
  newYork: -5,
  tokyo: 9,
}


targetDate = new Date("2025-08-25")
targetDateInTimezone = createDateInTimezone(targetDate, timezones.moscow)

interval = setInterval(updateCountdown, 1000);
updateCountdown();


function updateCountdown() {
  const currentDate = new Date();
  const difference = targetDateInTimezone - currentDate;

  timeConverter.setDifference(difference);

  if (timeConverter.isExpired()) {
    clearInterval(interval);
    document.getElementById("timer").innerText = "The event has started";
    return;
  }

  document.getElementById("days").innerText = timeConverter.days();
  document.getElementById("hours").innerText = timeConverter.hours();
  document.getElementById("minutes").innerText = timeConverter.minutes();
  document.getElementById("seconds").innerText = timeConverter.seconds();
};


function createDateInTimezone(date, timezoneOffset) {
  const timestamp = date.getTime();
  const timezoneOffsetMs = timezoneOffset * 60 * 60 * 1000;
  return adjustedTimestamp = timestamp - timezoneOffsetMs;
};
