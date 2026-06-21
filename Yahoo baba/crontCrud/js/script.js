const APIURL = "http://localhost:3000/api/users";

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.querySelector("#regusername").value;
    const email = document.querySelector("#regemail").value;
    const password = document.querySelector("#regpassword").value;

    const res = await fetch(`${APIURL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("User Register Successfull. Now you can Login");
      window.location.href = "login.html";
    } else {
      alert(data.message || "Registration Failed.");
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.querySelector("#loginusername").value;
    const password = document.querySelector("#loginpassword").value;

    const res = await fetch(`${APIURL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      window.location.href = "index.html";
    } else {
      alert(data.message || "Login Failed.");
    }
  });
}
