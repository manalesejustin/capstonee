let mode = "register";

/* =========================
   CHECK ACCESS
========================= */
function checkAuth(event) {
  let user = localStorage.getItem("user");

  if (!user) {
    event.preventDefault();
    document.getElementById("authModal").style.display = "block";

    mode = "register";
    setRegisterUI();
    clearInputs();
  }
}

/* =========================
   CLOSE MODAL
========================= */
function closeModal() {
  document.getElementById("authModal").style.display = "none";
}

/* =========================
   TOGGLE LOGIN / REGISTER
========================= */
function toggleMode() {
  mode = mode === "register" ? "login" : "register";

  document.getElementById("message").innerText = "";
  clearInputs();

  if (mode === "login") {
    document.getElementById("formTitle").innerText = "Login";
    document.getElementById("actionBtn").innerText = "Login";
    document.getElementById("switchText").innerText = "Don't have an account?";
    document.getElementById("switchBtn").innerText = "Go to Register";

    document.getElementById("fullname").style.display = "none";
    document.getElementById("email").style.display = "none";
    document.getElementById("confirmPassword").style.display = "none";
  } else {
    setRegisterUI();
  }
}

/* =========================
   MAIN AUTH FUNCTION
========================= */
function register() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value;

  let savedUser = JSON.parse(localStorage.getItem("user"));

  /* ================= REGISTER ================= */
  if (mode === "register") {
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (!fullname || !email || !username || !password || !confirmPassword) {
      document.getElementById("message").innerText = "Fill all fields";
      return;
    }

    if (password !== confirmPassword) {
      document.getElementById("message").innerText = "Passwords do not match";
      return;
    }

    let user = { fullname, email, username, password };
    localStorage.setItem("user", JSON.stringify(user));

    loadUser();
    closeModal();
    clearInputs();
  }

  /* ================= LOGIN ================= */
  else {
    savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      document.getElementById("message").innerText =
        "No account found. Please register.";
      return;
    }

    let inputUsername = username.toLowerCase();
    let savedUsername = savedUser.username.toLowerCase();

    if (
      inputUsername === savedUsername &&
      password === savedUser.password
    ) {
      document.getElementById("message").innerText = "Login successful!";

      loadUser();
      closeModal();
      clearInputs();

      // reset UI after login
      mode = "register";
      setRegisterUI();
    } else {
      document.getElementById("message").innerText =
        "Wrong username or password!";
    }
  }
}

/* =========================
   LOAD USER
========================= */
function loadUser() {
  let user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    document.getElementById("navUser").innerText = "👤 " + user.fullname;
    document.getElementById("welcomeText").innerText =
      "Welcome, " + user.fullname + "!";
  }
}

/* =========================
   LOGOUT
========================= */
function logout() {
  localStorage.removeItem("user");

  document.getElementById("navUser").innerText = "Guest";
  document.getElementById("welcomeText").innerText = "Welcome!";

  mode = "register";
  setRegisterUI();
  clearInputs();

  document.getElementById("authModal").style.display = "block";
}

/* =========================
   CLEAR INPUTS
========================= */
function clearInputs() {
  document.getElementById("fullname").value = "";
  document.getElementById("email").value = "";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("confirmPassword").value = "";
}

/* =========================
   REGISTER UI
========================= */
function setRegisterUI() {
  document.getElementById("formTitle").innerText = "Register";
  document.getElementById("actionBtn").innerText = "Register";
  document.getElementById("switchText").innerText = "Already have an account?";
  document.getElementById("switchBtn").innerText = "Go to Login";

  document.getElementById("fullname").style.display = "block";
  document.getElementById("email").style.display = "block";
  document.getElementById("confirmPassword").style.display = "block";
}

/* =========================
   ON LOAD
========================= */
window.onload = function () {
  let user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    loadUser();
  } else {
    document.getElementById("authModal").style.display = "block";
  }

  mode = "register";
  setRegisterUI();
  clearInputs();
};