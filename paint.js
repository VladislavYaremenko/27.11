/*
Додати в інтерфейсі вибор кольору лінії 
та ії lineWidth
*/
const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

const colorPicker = document.getElementById("lineColor");
const widthPicker = document.getElementById("lineWidth");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let isMouseDown = false;

function clear() {
  context.clearRect(0, 0, canvas.width, canvas.height);
}

document.addEventListener("mousedown", (ev) => {
  isMouseDown = true;
  context.beginPath();
  context.moveTo(ev.clientX, ev.clientY);
});

document.addEventListener("mouseup", () => {
  isMouseDown = false;
  context.closePath();
});

document.addEventListener("mousemove", (ev) => {
  if (isMouseDown) {
    context.strokeStyle = colorPicker.value;
    context.lineWidth = widthPicker.value;
    context.lineTo(ev.clientX, ev.clientY);
    context.stroke();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Delete") {
    clear();
  }
});
