function showPass(id) {
  let x = document.getElementById(id);
  if (x.type === "password") {
    x.type = "text";
  } else {
    x.type = "password";
  }
}

let signup = document.getElementById("signupForm");

if (signup) {
  signup.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let user = {
      email: email,
      password: password
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup done");
    window.location.href = "signin.html";
  });
}

let signin = document.getElementById("signinForm");

if (signin) {
  signin.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;

    let saved = JSON.parse(localStorage.getItem("user"));

    let dummyEmail = "admin@mail.com";
    let dummyPassword = "admin123";

    if (email === dummyEmail && password === dummyPassword) {
      sessionStorage.setItem("email", email);
      sessionStorage.setItem("password", password);
      window.location.href = "index.html";
      return;
    }

    if (saved && saved.email === email && saved.password === password) {
      window.location.href = "index.html";
    } else {
      alert("Wrong details");
    }
  });
}