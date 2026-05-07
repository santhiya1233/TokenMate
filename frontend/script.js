const API = "http://localhost:5000/api/auth";
let isRegister = false;

function toggleForm() {
  isRegister = !isRegister;

  document.getElementById("name").style.display = isRegister ? "block" : "none";
  document.getElementById("title").innerText = isRegister ? "Create Account" : "TokenMate";
  document.getElementById("subtitle").innerText = isRegister
    ? "Register new user"
    : "Login to Continue";

  document.getElementById("mainBtn").innerText = isRegister ? "Register" : "Login";
  document.getElementById("mainBtn").setAttribute(
    "onclick",
    isRegister ? "register()" : "login()"
  );

  const error = document.getElementById("error");
  if (error) error.innerText = "";
}

async function register() {
  const name = document.getElementById("name")?.value;
  const mobile = document.getElementById("mobile")?.value;
  const password = document.getElementById("password")?.value;
  const error = document.getElementById("error");

  if (!name || !mobile || !password) {
    if (error) error.innerText = "All fields are required";
    return;
  }

  try {
    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, mobile, password })
    });

    const data = await res.json();

    if (error) {
      error.innerText = data.message;
      error.style.color = res.ok ? "green" : "red";
    }

    if (res.ok) {
      document.getElementById("name").value = "";
      document.getElementById("mobile").value = "";
      document.getElementById("password").value = "";
      toggleForm(); // Switch to login after successful registration
    }
  } catch (err) {
    if (error) error.innerText = "Server not reachable";
  }
}

async function login() {
  const mobile = document.getElementById("mobile")?.value;
  const password = document.getElementById("password")?.value;
  const error = document.getElementById("error");

  if (!mobile || !password) {
    if (error) error.innerText = "Mobile and password are required";
    return;
  }

  try {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mobile, password })
    });

    const data = await res.json();

    if (res.ok) {
      window.location.href = "token.html";
    } else if (error) {
      error.innerText = data.message;
      error.style.color = "red";
    }
  } catch (err) {
    if (error) error.innerText = "Server not reachable";
  }
}

function logout() {
  window.location.href = "index.html";
}

function selectCategory(category) {
  localStorage.setItem("category", category);
  window.location.href = "categories.html";
}

const officeData = {
  Office: [
    { name: "Taluk Office", phone: "04142-230101", time: "10 AM - 5 PM" },
    { name: "VAO Office", phone: "04142-230102", time: "10 AM - 5 PM" },
    { name: "RTO Office", phone: "04142-230103", time: "9:30 AM - 4:30 PM" }
  ],
  Hospital: [
    { name: "Government Hospital", phone: "04142-222222", time: "24 Hours" },
    { name: "ESI Hospital", phone: "04142-223344", time: "24 Hours" },
    { name: "Private Clinic", phone: "04142-225566", time: "9 AM - 9 PM" }
  ],
  Bank: [
    { name: "State Bank of India", phone: "04142-231111", time: "9:30 AM - 4:30 PM" },
    { name: "Indian Bank", phone: "04142-232222", time: "10 AM - 4 PM" },
    { name: "HDFC Bank", phone: "04142-233333", time: "9:30 AM - 4 PM" }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const category = localStorage.getItem("category");
  const container = document.getElementById("selectedCategory");

  if (!category || !container) return;

  container.innerHTML = `<h2>${category} List - Cuddalore</h2>`;

  officeData[category].forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "card";
    div.style.animation = "fadeInCard 0.5s ease forwards";
    div.style.animationDelay = `${index * 0.2}s`;

    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>📞 ${item.phone}</p>
      <p>⏰ ${item.time}</p>
      <button class="button-spark" onclick="generateToken('${item.name}')">
        Generate Token
      </button>
    `;

    container.appendChild(div);
  });
});

async function generateToken(place) {
  const token = Math.floor(1 + Math.random() * 200);

  try {
    const res = await fetch("http://localhost:5000/api/token/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        place: place,
        tokenNumber: token
      })
    });

    const data = await res.json();

    if (res.ok) {
      alert(`✅ Token Generated & Saved!\n\nPlace: ${place}\nToken Number: ${token}`);
    } else {
      alert("❌ Failed to save token");
    }
  } catch (err) {
    alert("❌ Server not reachable");
  }
}


const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeInCard {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);
