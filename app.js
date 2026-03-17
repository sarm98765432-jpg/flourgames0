let balance = 0;
let currentUser = null;

function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.style.display = "none");
  document.getElementById(page).style.display = "block";
}

function updateBalance() {
  document.getElementById("balance").innerText = "Баланс: " + balance;
}

function register() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  auth.createUserWithEmailAndPassword(email, pass)
    .then(user => {
      db.collection("users").doc(user.user.uid).set({
        balance: 1000
      });
    });
}

function login() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, pass);
}

function logout() {
  auth.signOut();
}

auth.onAuthStateChanged(user => {
  if (user) {
    currentUser = user;

    document.getElementById("auth").style.display = "none";
    document.getElementById("main").style.display = "block";

    document.getElementById("userEmail").innerText = user.email;

    db.collection("users").doc(user.uid).onSnapshot(doc => {
      balance = doc.data().balance;
      updateBalance();
    });

  } else {
    document.getElementById("auth").style.display = "block";
    document.getElementById("main").style.display = "none";
  }
});