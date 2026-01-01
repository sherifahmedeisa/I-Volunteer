const map3d = document.getElementById("map-3d");
const popup = document.getElementById("popup");

fetch("shifts.json")
  .then(res => res.json())
  .then(data => init(data.halls, data.gates));

function init(halls, gates) {
  [...halls, ...gates].forEach(point => {
    const el = document.createElement("div");
    el.className = "point";
    el.style.left = point.x + "%";
    el.style.top = point.y + "%";

    el.onclick = () => showPopup(point);

    map3d.appendChild(el);
  });
}

function showPopup(point) {
  let html = `<strong>${point.name}</strong><br><br>`;

  if (Array.isArray(point.current)) {
    html += "👥 Current Volunteers:<br>";
    point.current.forEach(v => {
      html += `• ${v}<br>`;
    });
  } else {
    html += `🕒 Now: ${point.current}<br>`;
    html += `➡️ Next: ${point.next}`;
  }

  popup.innerHTML = html;
  popup.classList.remove("hidden");
}
