import "./style.css";

const pw = document.getElementById("password");
const btnShow = document.getElementById("togglePassword");
const icon = document.getElementById("eyeIcon");
const form = document.getElementById("loginForm");
const result = document.querySelector(".result");

btnShow.addEventListener("click", () => {
  const isHidden = pw.type === "password";
  pw.type = isHidden ? "text" : "password";
  icon.classList.toggle("fa-eye", !isHidden);
  icon.classList.toggle("fa-eye-slash", isHidden);
  btnShow.setAttribute(
    "aria-label",
    isHidden ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
  );
});


form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = form.email.value;
  const password = form.password.value;

  const response = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();
  result.textContent = data.message;
  result.style.setProperty("color", data.success ? "green" : "red", "important");

  if (data.success) {
    setTimeout(() => {
      window.location.href = "https://github.com/ekoasmoro";
    }, 800);
  }
});
