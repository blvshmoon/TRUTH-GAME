// 🔥 IMPORT FIREBASE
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

// 🚀 INIT
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// 🎡 CANVAS
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

canvas.width = 300;
canvas.height = 300;

// 👥 DATA PLAYER
const names = ["Difa", "Lia", "Difa", "Lia", "Difa", "Lia", "Difa", "Lia"];

const questions = {
  Difa: [
    "Lagu favorit?",
    "Crush sekarang?",
    "Pernah nangis gara-gara siapa?",
    "Hal paling malu?",
    "Pernah bohong ke siapa?",
    "Orang paling ngeselin?",
    "Pernah suka temen?",
    "Rahasia yang belum keungkap?",
    "Kangen siapa?",
    "Pernah ghosting?",
    "Pernah diselingkuhin?",
    "Cinta pertama?",
    "Pernah baper sepihak?",
    "Pernah cemburu?",
    "Pernah stalking?",
    "Pernah naksir guru?",
    "Pernah bohong ke ortu?",
    "Pernah nangis di sekolah?",
    "Pernah ngerasa jelek?",
    "Pernah iri sama orang?",
    "Hal yang ditakutin?"
  ],
  Lia: [
    "Lagu favorit?",
    "Crush sekarang?",
    "Pernah nangis gara-gara siapa?",
    "Hal paling malu?",
    "Pernah bohong ke siapa?",
    "Orang paling ngeselin?",
    "Pernah suka temen?",
    "Rahasia yang belum keungkap?",
    "Kangen siapa?",
    "Pernah ghosting?",
    "Pernah diselingkuhin?",
    "Cinta pertama?",
    "Pernah baper sepihak?",
    "Pernah cemburu?",
    "Pernah stalking?",
    "Pernah naksir guru?",
    "Pernah bohong ke ortu?",
    "Pernah nangis di sekolah?",
    "Pernah ngerasa jelek?",
    "Pernah iri sama orang?",
    "Hal yang ditakutin?"
  ]
};

// 🎨 DRAW WHEEL
function drawWheel() {
  const arc = (2 * Math.PI) / names.length;

  names.forEach((name, i) => {
    ctx.beginPath();
    ctx.fillStyle = i % 2 === 0 ? "#ff8fb1" : "#ff5c9d";
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 150, arc * i, arc * (i + 1));
    ctx.fill();

    ctx.save();
    ctx.translate(150, 150);
    ctx.rotate(arc * i + arc / 2);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(name, 60, 5);
    ctx.restore();
  });
}

drawWheel();

// 🎯 SPIN
let angle = 0;
let currentRoom = null;

function spinWheel(finalDeg) {
  canvas.style.transition = "transform 4s ease-out";
  canvas.style.transform = `rotate(${finalDeg}deg)`;

  setTimeout(() => {
    const index = Math.floor(names.length - (finalDeg % 360) / (360 / names.length)) % names.length;
    const selected = names[index];
    showQuestion(selected);
  }, 4000);
}

// 🎀 POPUP
function showQuestion(name) {
  const list = questions[name];
  const randomQ = list[Math.floor(Math.random() * list.length)];

  document.getElementById("popupName").innerText = name;
  document.getElementById("popupText").innerText = randomQ;
  document.getElementById("popup").style.display = "flex";
}

window.closePopup = function () {
  document.getElementById("popup").style.display = "none";
};

// 🎮 SPIN BUTTON
document.getElementById("spinBtn").onclick = () => {
  if (!currentRoom) {
    alert("Masuk room dulu!");
    return;
  }

  const randomDeg = Math.floor(Math.random() * 360 + 2000);

  // 🔥 KIRIM KE FIREBASE
  update(ref(db, "rooms/" + currentRoom), {
    spin: randomDeg
  });
};

// 🔥 CREATE ROOM
document.getElementById("createRoom").onclick = () => {
  const code = Math.random().toString(36).substring(2, 7).toUpperCase();
  currentRoom = code;

  set(ref(db, "rooms/" + code), {
    spin: 0
  });

  document.getElementById("roomCodeDisplay").innerText = "Room: " + code;

  listenRoom(code);
};

// 🔗 JOIN ROOM
document.getElementById("joinRoom").onclick = () => {
  const code = document.getElementById("roomInput").value.toUpperCase();
  if (!code) return;

  currentRoom = code;
  document.getElementById("roomCodeDisplay").innerText = "Joined: " + code;

  listenRoom(code);
};

// 👂 LISTENER (REALTIME)
function listenRoom(code) {
  const roomRef = ref(db, "rooms/" + code);

  onValue(roomRef, (snapshot) => {
    const data = snapshot.val();
    if (!data) return;

    if (data.spin) {
      spinWheel(data.spin);
    }
  });
      }
