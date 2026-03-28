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
// 🔊 AUDIO PRO (NO FILE)
// ==========================
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// 🎉 suara menang (gemoy)
function playWinSound() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(800, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.2);

  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.3);
}

// 🎡 suara tick roda
function playTick() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "square";
  osc.frequency.value = 1000;

  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.05);
}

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
  Difa: ["kalau kamu lagi cape, terus respon aku ga sesuai sama apa yang kamu mau atau beda dari biasanya ( lebih cuek ), kamu marah atau malah nambah cape? dan kenapa?","semisalnya takdir berkata lain, kita yang awalnya mau tinggal bareng malah ga jadi, apa solusi dari masalah ini?","pas kita tinggal bareng nih, pasti selalu panggil sayang, nah kalau aku ga manggil sayang ke kamu seharian, kamu bakal mikir aku udah ga sayang atau aku udah bosen manggil sayang?","kalau aku manggil kamu nama doang di depan temen yang tau hubungan kita, itu jadi masalah bagi kamu ga?","kamu bisa ga kalau marah jangan malah tidur atau diem, ganti jadi bawel, rungsing, atau tantrum, bisa ga?","di hari masih kerja aku janji bakal ngajak kamu keluar buat jalan-jalan, tapi pas di weekend nya janji itu ga terlaksana, kamu bakal ngerasain apa?","aku ngajak temen kerja aku ke rumah kita berdua nanti, terus ga sengaja bahas sesuatu yang ga kamu suka, kamu bakal negur atau malah nanti negur nya ke aku doang?","sesuatu yang mustahil bakal terjadi, ga ada yang ga mungkin. kalau suatu saat kedua orang tua kamu tau hubungan kita berdua apa, setelahnya mereka pengen bawa kamu jauh dari aku, kamu menyikapi nya gimana? itu orang tua kamu, pasti kamu sayang","siap ga kamu kalau aku minta sesuatu yang ga kepikiran sama sekali di otak kamu?","ayo jujur sama aku ya, kamu masih tertarik sama lawan jenis, atau ga ada rasa tertarik sama sekali?","ada satu laki-laki yang merhatiin kamu banget, tau apapun yang kamu suka atau ga suka meski dia udah kamu hindari berkali-kali tapi dia ga nyerah. disalah satu kesempatan dia untuk dekat kamu itu, ada ga yang bakal kamu respon cara dia ngedeketin kamu?","kamu marah kalau aku bahas perempuan lain, misalnya perempuan di tiktok atau di media sosial lainnya yang lagi beredar?","kamu mau ngajarin sesuatu ga sama aku yang umurnya lebih muda dari kamu? itung-itung pengalaman hidup.","kalau aku lagi di dalam kondisi ga baik-baik aja, kamu bakal sadar? gimana caranya?","keadaan nya kita renggang karena masalah yang bisa dibilang gede, kira-kira siapa yang bakal ngerapihin masalah kerenggangan itu? aku atau kamu? jelasin.","suatu saat aku pasti negur kamu soal pakaian, tapi sebisa mungkin aku ngerangkai kata supaya kamu ga tersinggung atau merasa ga dihargai, kamu milih dengerin atau sebaliknya? bodoamat gitu.","jujur, bagi aku kamu perempuan yang bikin aku mau menata kembali masa depan indah disana, tapi di satu sisi pasti ada aja hal yang selalu bikin aku berpikiran sebaliknya, dan kamu kena imbasnya, kamu bakal bilang ke aku gimana?","siapa orang yang pertama kali bakal kamu hubungi kalau lagi berantem sama aku?","kamu lagi nangis nih terus aku liat, nah itu aku harus ngapain? soalnya aku takut kamu malah marah-marah kalau aku deketin pas lagi sensitif gitu.","siapa tau nanti kamu ngerasa ga kayak di posisi sebelumnya di hubungan ini, kamu ngerasa lebih turun posisi, yang tadinya di prioritasin jadi ga di prioritasin sama sekali, atau dibiarin sama aku. kamu ngeraih posisi sebelumnya atau langsung aja serang aku kenapa aku berubah gitu aja?","aku kan pelupa yang di sengaja, kalau aku pura-pura lupain hal-hal kecil tentang kamu, kamu gimana? respon nya","aku mau minta sesuatu dari kamu yang ga kamu pikirkan sama sekali sebelumnya, kamu siap ngasih nya?"],
  Lia: ["kamu suka kesel ga kalo aku terus nanya (kamu sayang sama aku ga??) ,kenapa??","menurut kamu aku masii egois ga waktu kita berantem??","menurut kamu apa kebiasaan aku yang sebenernya bikin kamu cape tapi kamu ga berani ngomong??","kapan terakhir kali kamu bohong ke aku meski bohong kecil dan kenapa kamu ngerasa perlu ngelakuin itu??","kalo kamu lagi cemburu aku harus ngapaian??","menurut kamu seberapa penting sii rasa cemburu di dalam hubungan??","ada ga hal yang menurut aku biasa aja tapi menurut kamu itu tuh ngeselin bangettt??","gimana caranya biar aku bisa jadi pasangan yang terbaik buat kamu??","ada ga masalah yang udaa kita anggap beres padahal masii pengen kamu bahas??","ada ga orang lain yang akhir² ini kamu chat secara intens??","menurut kamu alasan seseorang selingkuh itu kenapa??","aku udaa jadi support system kamu atau belum?? kenapa??","kalo kamu kecewa sama aku gimana caranya biar kamu bisa maafin aku??","menurut kamu selain selingkuh apa sii yang bisa bikin hubungan kita rusak??","ada ga hal yang belum kamu percayai sepenuhnya dari aku??","apa yang ada dipikaran kamu waktu pas pertama kali kenal??","kalo semisal kamu udaa tau semua keburukan aku apa yang bakal kamu lakuin??","hal apa yang sering bikin kamu overthinking??","sejauh ini aku lebih sering ngertiin kamu atau banyak salah pahamnya??","ada ga hal yang bikin kamu insecure di dalam hubungan ini??","apa yang kamu rasain waktu aku ceritain masa lalu aku??","dari 1-10 seberapa besar kamu ngerasa disayang sama aku?? kenapa??"]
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
  audioCtx.resume(); // 🔥 penting buat HP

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
// 🎬 ANIMASI + SOUND
// ==========================
function startSpin(spin, result) {
  let duration = 3000;
  let start = null;
  let lastTick = 0;

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animate(t) {
    if (!start) start = t;

    let progress = (t - start) / duration;
    if (progress > 1) progress = 1;

    let eased = easeOut(progress);
    let rotate = spin * eased;

    // 🔊 TICK SOUND (realistic)
    let speed = 1 - progress;
    if (t - lastTick > 50 + (speed * 200)) {
      playTick();
      lastTick = t;
    }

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
  playWinSound(); // 🔥 GEMOY SOUND

  document.getElementById("popupName").innerText = result.name;
  document.getElementById("popupText").innerText = result.question;

  document.getElementById("popup").style.display = "flex";
}

window.closePopup = function () {
  document.getElementById("popup").style.display = "none";
};
