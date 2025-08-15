const loginForm = document.querySelector(".login-form");
const registerForm = document.querySelector(".register-form");
const wrapper = document.querySelector(".wrapper");
const loginTitle = document.querySelector(".title-login");
const registerTitle = document.querySelector(".title-register");
const signUpBtn = document.querySelector("#SignUpBtn");
const signInBtn = document.querySelector("#SignInBtn");

function loginFunction(){
    loginForm.style.left = "50%";
    loginForm.style.opacity = 1;
    registerForm.style.left = "150%";
    registerForm.style.opacity = 0;
    wrapper.style.height = "500px"; // Altura para login
    loginTitle.style.top = "50%";
    loginTitle.style.opacity = 1;
    registerTitle.style.top = "50px";
    registerTitle.style.opacity = 0;
}

function registerFunction(){
    loginForm.style.left = "-50%";
    loginForm.style.opacity = 0;
    registerForm.style.left = "50%";
    registerForm.style.opacity = 1;
    wrapper.style.height = "710px"; // Altura para registro
    loginTitle.style.top = "-50px";
    loginTitle.style.opacity = 0;
    registerTitle.style.top = "50%";
    registerTitle.style.opacity = 1;
}

// public/js/login.js
document.getElementById('loginForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const nit = document.getElementById('log-email').value;
  const password = document.getElementById('log-pass').value;

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nit, password })
    });

    const data = await response.json();

    if (data.success) {
      // Redirige a la página principal del sistema
      window.location.href = '/inicio'; //
    } else {
      alert(data.message || 'Credenciales inválidas');
    }
  } catch (err) {
    alert('Error al iniciar sesión');
    console.error(err);
  }
});
