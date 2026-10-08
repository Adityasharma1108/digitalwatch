function updateClock() {
  const now = new Date();
  document.getElementById("hrs").textContent = String(now.getHours()).padStart(2, "0");
  document.getElementById("mins").textContent = String(now.getMinutes()).padStart(2, "0");
  document.getElementById("sec").textContent = String(now.getSeconds()).padStart(2, "0");
}
updateClock();
setInterval(updateClock, 1000);