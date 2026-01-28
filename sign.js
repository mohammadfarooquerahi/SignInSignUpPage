const loginbtn = document.querySelector("#login");
const registerbtn = document.querySelector("#register");
const loginForm = document.querySelector(".loginForm");
const registerForm = document.querySelector(".registerForm");
const col1 = document.querySelector(".col1");
const col2 = document.querySelector(".col2");
const forgetpassword = document.querySelector(".forgetpassword");
const submitBtn = document.querySelector(".submitBtn");
const formTittle = document.querySelector(".formTittle");
const username = document.querySelector(".username");
const password = document.querySelector(".password");
const email = document.querySelector(".email");

loginbtn.addEventListener("click", () => {
  loginbtn.style.backgroundColor = "#21264d";
  registerbtn.style.backgroundColor = "rgba(255, 255 ,255 , 0.2)";
  loginbtn.style.color = "#fff";
  console.log("lgbtn");
  registerbtn.style.color = "#21264d";

  loginForm.style.left = "50%";
  registerForm.style.left = "-300%";
});

registerbtn.addEventListener("click", () => {
  loginbtn.style.backgroundColor = "rgba(255, 255 ,255 , 0.2)";
  registerbtn.style.backgroundColor = "#21264d";
  registerbtn.style.color = "#fff";
  loginbtn.style.color = "#21264d";

  loginForm.style.left = "-300%";
  registerForm.style.left = "50%";

  console.log("signup");
});

const usernamevalue = document.querySelector(".username").value;
const passwordvalue = document.querySelector(".password").value;

submitBtn.addEventListener("click", () => {
  console.log("clicked");
  alert("Welcome to farooq");
});

forgetpassword.addEventListener("click", () => {
  alert("Reset link has been sent.");
  console.log("forget");
});

function togglePassword(inputId, icon) {
  const input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  } else {
    input.type = "password";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  }
}

// submitBtn.addEventListener('click' () => {
//   console.log('submitbtnclicked');

// })
