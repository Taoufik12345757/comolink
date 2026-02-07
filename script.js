/* =========================
   FIREBASE CONFIG
========================= */
var firebaseConfig = {
  apiKey: "API_KEY",
  authDomain: "PROJECT_ID.firebaseapp.com",
  projectId: "PROJECT_ID",
  storageBucket: "PROJECT_ID.appspot.com",
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

let logged = false;

/* =========================
   AUTH STATE
========================= */
auth.onAuthStateChanged(user => {
  logged = !!user;
  if(user){
    closeAuth();
  }
});

/* =========================
   MODALS
========================= */
function openAuth(){
  document.getElementById("auth").classList.remove("hidden");
}

function closeAuth(){
  document.getElementById("auth").classList.add("hidden");
}

function openUpload(){
  if(!logged){
    alert("⚠️ خاصك تسجّل الدخول");
    return;
  }
  document.getElementById("uploadModal").classList.remove("hidden");
}

function closeUpload(){
  document.getElementById("uploadModal").classList.add("hidden");
}

/* =========================
   LOGIN / REGISTER
========================= */
function login(){
  const email = document.getElementById("email").value;
  const pass  = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, pass)
    .then(()=>alert("مرحبا بك 🔥"))
    .catch(e=>alert(e.message));
}

function register(){
  const email = document.getElementById("email").value;
  const pass  = document.getElementById("password").value;

  auth.createUserWithEmailAndPassword(email, pass)
    .then(()=>alert("تم إنشاء الحساب ✅"))
    .catch(e=>alert(e.message));
}

/* =========================
   LIKE
========================= */
function like(){
  if(!logged){
    alert("⚠️ خاصك تسجيل الدخول");
    return;
  }
  event.target.classList.toggle("active");
}

/* =========================
   SHARE
========================= */
function share(){
  if(!logged){
    alert("⚠️ خاصك تسجيل الدخول");
    return;
  }
  navigator.clipboard.writeText(window.location.href);
  alert("🔗 تم نسخ الرابط");
}

/* =========================
   UPLOAD FILE
========================= */
function uploadFile(){
  const file = document.getElementById("fileInput").files[0];
  if(!file){
    alert("اختار ملف");
    return;
  }

  const ref = storage.ref("uploads/" + Date.now() + "_" + file.name);
  const task = ref.put(file);

  task.on("state_changed",
    null,
    err => alert(err.message),
    () => {
      task.snapshot.ref.getDownloadURL().then(url => {
        db.collection("reels").add({
          url: url,
          type: file.type.startsWith("video") ? "video" : "image",
          created: firebase.firestore.FieldValue.serverTimestamp()
        });
        addReelToFeed(url, file.type);
        closeUpload();
      });
    }
  );
}

/* =========================
   ADD REEL TO FEED
========================= */
function addReelToFeed(url, type){
  const reel = document.createElement("div");
  reel.className = "reel";

  if(type.startsWith("video")){
    const v = document.createElement("video");
    v.src = url;
    v.autoplay = true;
    v.loop = true;
    v.muted = true;
    v.className = "reelMedia";
    reel.appendChild(v);
  }else{
    const img = document.createElement("img");
    img.src = url;
    img.className = "reelMedia";
    reel.appendChild(img);
  }

  reel.innerHTML += `
    <div class="actions">
      <button class="btn like" onclick="like()">❤️</button>
      <button class="btn comment">💬</button>
      <button class="btn share" onclick="share()">🔗</button>
      <button class="btn upload" onclick="openUpload()">＋</button>
    </div>
    <div class="profile" onclick="openAuth()">🦁</div>
  `;

  document.getElementById("feed").appendChild(reel);
}

/* =========================
   LOAD REELS
========================= */
db.collection("reels")
  .orderBy("created","desc")
  .onSnapshot(snapshot=>{
    snapshot.docChanges().forEach(change=>{
      if(change.type === "added"){
        const data = change.doc.data();
        addReelToFeed(data.url, data.type);
      }
    });
  });
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDIO02X4tm19Ku8yfRioE2ed_WSqlCWeH0",
  authDomain: "comolink-67a97.firebaseapp.com",
  projectId: "comolink-67a97",
  storageBucket: "comolink-67a97.firebasestorage.app",
  messagingSenderId: "320095338743",
  appId: "1:320095338743:web:3ed5975e5a14bf7c5853f2",
  measurementId: "G-1HVX5YY736"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);