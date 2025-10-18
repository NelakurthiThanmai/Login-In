
document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (email === "user@email.com" && password === "123456") {
    alert("✅ Login Successful!");
  } else {
    alert("❌ Invalid email or password!");
  }
});
