// main.js

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const nav = document.getElementById("navbar");

  if (nav) {
    nav.innerHTML = `
      <a href="index.html">Home</a>
      <a href="products.html">Products</a>
      <a href="cart.html">Cart</a>
      ${user ? `
        <a href="profile.html">Profile</a>
        <a href="#" onclick="logoutUser()">Logout</a>
      ` : `
        <a href="login.html">Login</a>
        <a href="register.html">Register</a>
      `}
    `;
  }

  // Display user name if logged in
  if (document.getElementById("welcomeUser") && user) {
    document.getElementById("welcomeUser").innerText = `Welcome, ${user.name}!`;
  }
});

function logoutUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}
const backendURL = "http://localhost:5000"; // backend URL

fetch(`${backendURL}/api/test`)
  .then(res => res.json())
  .then(data => {
    console.log("Backend says:", data.message);
  })
  .catch(err => console.error("Error:", err));

