function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  error.textContent = "";

  if (!username || !password) {
    error.textContent = "Please enter username and password";
    return;
  }

  // Temporary credentials (replace with backend later)
  if (username === "admin" && password === "1234") {
    localStorage.setItem("adminLoggedIn", "true");
    window.location.href = "admin.html";
  } else {
    error.textContent = "Invalid credentials";
  }
}
function login() {
  const pin = document.getElementById("adminPin").value;

  if (pin === "1234") {
    localStorage.setItem("adminLoggedIn", "true");
    window.location.href = "admin.html";
  } else {
    alert("Wrong PIN ❌");
  }
}
