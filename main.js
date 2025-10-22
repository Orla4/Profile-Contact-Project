function updateTime() {
  const timeElement = document.getElementById('current-time');
  timeElement.textContent = `Current time: ${Date.now()} ms`;
}

// Run once and then update every second
updateTime();
setInterval(updateTime, 1000);