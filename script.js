// 🔥 IMPORT FIREBASE (MODULE)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, set, onValue, update } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// 🔑 CONFIG KAMU
const firebaseConfig = {
  apiKey: "AIzaSyCjmjvMxFB8eDRYmyvSldsiBNJBs5fBGEQ",
  authDomain: "uler-tangga-td.firebaseapp.com",
  databaseURL: "https://uler-tangga-td-default-rtdb.firebaseio.com",
  projectId: "uler-tangga-td",
  storageBucket: "uler-tangga-td.firebasestorage.app",
  messagingSenderId: "973713138088",
  appId: "1:973713138088:web:fefaee5ba83d9069833d9d",
  measurementId: "G-5MYNCHJHW9"
};

// 🚀 INIT FIREBASE
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// 📱 TELEGRAM MINI APP (optional)
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.expand();
  tg.ready();
}

// ==========================
// 🎡 CANVAS SETUP
// ==========================
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
canvas.width = 300;
canvas.height = 300;

// 🎯 DATA
const options = ["Difa","Lia","Difa","Lia","Difa","Lia","Difa","Lia"];

const questions = {
  Difa: [
    "Rahasia kamu?",
    "Crush kamu siapa?",
    "Pernah nangis gara-gara siapa?",
    "Hal paling malu?",
    "Pernah bohong?",
    "Kangen siapa?",
    "Pernah cemburu?",
    "Pernah stalking?",
    "Cinta pertama?",
    "Hal yang ditakutin?",
    "Pernah iri?",
    "Pernah ghosting?",
    "Pernah naksir guru?",
    "Film favorit?",
    "Lagu favorit?",
    "Pernah dimarahin?",
    "Orang penting?",
    "Pernah jatuh cinta?",
    "Warna favorit?",
    "Pernah baper?",
    "Mimpi terbesar?"
  ],
  Lia: [
    "Rahasia kamu?",
    "Crush kamu siapa?",
    "Pernah nangis gara-gara siapa?",
    "Hal paling malu?",
    "Pernah bohong?",
    "Kangen siapa?",
    "Pernah cemburu?",
    "Pernah stalking?",
    "Cinta pertama?",
    "Hal yang ditakutin?",
    "Pernah iri?",
    "Pernah ghosting?",
    "Pernah naksir guru?",
    "Film favorit?",
    "Lagu favorit?",
    "Pernah dimarahin?",
    "Orang penting?",
    "Pernah jatuh cinta?",
    "Warna favorit?",
    "Pernah baper?",
    "Mimpi terbesar?"
  ]
};

// ==========================
// 🎨 DRAW WHEEL
// ==========================
function drawWheel() {
  const arc = (2 * Math.PI) / options.length;

  for (let i = 0; i < options.length; i++) {
    ctx.beginPath();
    ctx.fillStyle = i % 2 ? "#ff69b4" : "#ffc0cb";
    ctx.moveTo(150,150);
    ctx.arc(150,150,150,i*arc,(i+1)*arc);
    ctx.fill();

    ctx.save();
    ctx.translate(150,150);
    ctx.rotate(i*arc + arc/2);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(options[i],50,5);
    ctx.restore();
  }
}

drawWheel();

// ==========================
// 🎮 ROOM SYSTEM
// ==========================
let currentRoom = null;

// CREATE ROOM
document.getElementById("createRoom").onclick = () => {
  const code = Math.random().toString(36).substring(2,7).toUpperCase();
  currentRoom = code;

  set(ref(db, "rooms/" + code), {
    spin: 0
  });

  document.getElementById("roomCodeDisplay").innerText = "Room: " + code;

  listenRoom(code);
};

// JOIN ROOM
document.getElementById("joinRoom").onclick = () => {
  const code = document.getElementById("roomInput").value.toUpperCase();
  if (!code) return alert("Masukin kode!");

  currentRoom = code;
  document.getElementById("roomCodeDisplay").innerText = "Joined: " + code;

  listenRoom(code);
};

// ==========================
// 🎡 SPIN SYSTEM
// ==========================
let angle = 0;

// BUTTON SPIN
document.getElementById("spinBtn").onclick = () => {
  if (!currentRoom) {
    alert("Masuk room dulu!");
    return;
  }

  const spinValue = Math.random() * 360 + 2000;

  update(ref(db, "rooms/" + currentRoom), {
    spin: spinValue
  });
};

// LISTEN REALTIME
function listenRoom(code) {
  const roomRef = ref(db, "rooms/" + code);

  onValue(roomRef, (snap) => {
    const data = snap.val();
    if (!data) return;

    if (data.spin) {
      startSpin(data.spin);
    }
  });
}

// ANIMASI SPIN
function startSpin(spin) {
  let duration = 2000;
  let start = null;

  function animate(t) {
    if (!start) start = t;

    let progress = t - start;
    let rotate = spin * (progress / duration);

    ctx.clearRect(0,0,300,300);
    ctx.save();
    ctx.translate(150,150);
    ctx.rotate((angle + rotate) * Math.PI/180);
    ctx.translate(-150,-150);
    drawWheel();
    ctx.restore();

    if (progress < duration) {
      requestAnimationFrame(animate);
    } else {
      angle += spin;
      showResult();
    }
  }

  requestAnimationFrame(animate);
}

// ==========================
// 🎉 RESULT + POPUP
// ==========================
function showResult() {
  const arc = 360 / options.length;
  const index = Math.floor((360 - (angle % 360)) / arc) % options.length;

  const name = options[index];
  const list = questions[name];
  const randomQ = list[Math.floor(Math.random() * list.length)];

  document.getElementById("popupName").innerText = name;
  document.getElementById("popupText").innerText = randomQ;

  document.getElementById("popup").style.display = "flex";
}

// CLOSE POPUP
window.closePopup = function () {
  document.getElementById("popup").style.display = "none";
};
