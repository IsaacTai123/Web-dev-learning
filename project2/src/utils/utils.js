export function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function shouldShowTime(currTime, prevTime) {
  return currTime - prevTime > 5 * 60 * 1000;
}

export function formatTime(timestamp) {
  const date = new Date(timestamp);

  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const yyyy = date.getFullYear();

  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');

  return `${mm}/${dd}/${yyyy}, ${hh}:${min}`;
}

export function scrollToBottom() {
  const msgArea = document.querySelector(".message-list");
  if (msgArea) {
    msgArea.scrollTop = msgArea.scrollHeight;
  }
}
