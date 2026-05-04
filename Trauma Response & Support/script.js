// 🔥 YOUR FIREBASE CONFIG HERE
const firebaseConfig = {
  apiKey: "AIzaSyCxGETutsCHUbSDAhpvONIG7Wln3y6RLWA",
  authDomain: "trauma-response-and-support.firebaseapp.com",
  projectId: "trauma-response-and-support",
  storageBucket: "trauma-response-and-support.firebasestorage.app",
  messagingSenderId: "622016513057",
  appId: "1:622016513057:web:258288fa0d31713f6b8f60",
  measurementId: "G-9KF2WFEEZW"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// LOGIN
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    auth.signInWithEmailAndPassword(email, password)
    .then(() => {
        document.getElementById("status").innerText = "✅ Logged in!";
    })
    .catch(err => {
        document.getElementById("status").innerText = err.message;
    });
}

// REGISTER
function register() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    auth.createUserWithEmailAndPassword(email, password)
    .then(() => {
        document.getElementById("status").innerText = "✅ Registered!";
    })
    .catch(err => {
        document.getElementById("status").innerText = err.message;
    });
}

// 🌙 THEME TOGGLE
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
});