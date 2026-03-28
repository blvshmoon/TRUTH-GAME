// 🔥 IMPORT FIREBASE
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, set, onValue, update } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// 🔑 CONFIG
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "uler-tangga-td.firebaseapp.com",
  databaseURL: "https://uler-tangga-td-default-rtdb.firebaseio.com",
  projectId: "uler-tangga-td",
  storageBucket: "uler-tangga-td.firebasestorage.app",
  messagingSenderId: "973713138088",
  appId: "1:973713138088:web:fefaee5ba83d9069833d9d"
};

// 🚀 INIT
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ==========================
// 🎡 CANVAS
// ==========================
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

canvas.width = 300;
canvas.height = 300;

// 🎯 DATA
const options = ["Difa","Lia","Difa","Lia","Difa","Lia","Difa","Lia"];

const questions = {
  Difa: ["Rahasia kamu?","Crush kamu siapa?","Pernah nangis gara-gara siapa?","Hal paling malu?","Pernah bohong?","Kangen siapa?","Pernah cemburu?","Pernah stalking?","Cinta pertama?","Hal yang ditakutin?","Pernah iri?","Pernah ghosting?","Pernah naksir guru?","Film favorit?","Lagu favorit?","Pernah dimarahin?","Orang penting?","Pernah jatuh cinta?","Warna favorit?","Pernah baper?","Mimpi terbesar?"],
  Lia: ["Rahasia kamu?","Crush kamu siapa?","Pernah nangis gara-gara siapa?","Hal paling malu?","Pernah bohong?","Kangen siapa?","Pernah cemburu?","Pernah stalking?","Cinta pertama?","Hal yang ditakutin?","Pernah iri?","Pernah ghosting?","Pernah naksir guru?","Film favorit?","Lagu favorit?","Pernah dimarahin?","Orang penting?","Pernah jatuh cinta?","Warna favorit?","Pernah baper?","Mimpi terbesar?"]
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

document.getElementById("createRoom").onclick = () => {
  const code = Math.random().toString(36).substring(2,7).toUpperCase();
  currentRoom = code;

  set(ref(db, "rooms/" + code), {
    spin: 0,
    result: null
  });

  document.getElementById("roomCodeDisplay").innerText = "Room: " + code;
  listenRoom(code);
};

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
let isSpinning = false;

document.getElementById("spinBtn").onclick = () => {
  if (!currentRoom) return alert("Masuk room dulu!");
  if (isSpinning) return;

  isSpinning = true;

  const spinValue = Math.random() * 360 + 2000;

  const arc = 360 / options.length;
  const index = Math.floor((360 - (spinValue % 360)) / arc) % options.length;

  const name = options[index];
  const list = questions[name];
  const randomQ = list[Math.floor(Math.random() * list.length)];

  update(ref(db, "rooms/" + currentRoom), {
    spin: spinValue,
    result: {
      name: name,
      question: randomQ
    }
  });

  setTimeout(() => {
    isSpinning = false;
  }, 3000);
};

// ==========================
// 📡 LISTENER
// ==========================
function listenRoom(code) {
  const roomRef = ref(db, "rooms/" + code);

  onValue(roomRef, (snap) => {
    const data = snap.val();
    if (!data) return;

    if (data.spin && data.result) {
      startSpin(data.spin, data.result);
    }
  });
}

// ==========================
// 🎬 ANIMASI SMOOTH
// ==========================
function startSpin(spin, result) {
  let duration = 3000;
  let start = null;

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animate(t) {
    if (!start) start = t;

    let progress = (t - start) / duration;
    if (progress > 1) progress = 1;

    let eased = easeOut(progress);
    let rotate = spin * eased;

    ctx.clearRect(0,0,300,300);
    ctx.save();
    ctx.translate(150,150);
    ctx.rotate((angle + rotate) * Math.PI/180);
    ctx.translate(-150,-150);
    drawWheel();
    ctx.restore();

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      angle = (angle + spin) % 360;
      showResult(result);
    }
  }

  requestAnimationFrame(animate);
}

// ==========================
// 🎉 POPUP RESULT
// ==========================
function showResult(result) {
  document.getElementById("popupName").innerText = result.name;
  document.getElementById("popupText").innerText = result.question;

  document.getElementById("popup").style.display = "flex";
}

window.closePopup = function () {
  document.getElementById("popup").style.display = "none";
};
