const API_URL = "http://localhost:5500"; // Update with your actual backend URL

document.addEventListener("DOMContentLoaded", () => {
  // Register User
  const registerForm = document.querySelector("#registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const name = document.querySelector("#name").value;
      const email = document.querySelector("#email").value;
      const password = document.querySelector("#password").value;

      try {
        const response = await fetch(`${API_URL}/api/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();
        alert(data.message);

        if (response.status === 201) window.location.href = "login.html";
      } catch (error) {
        alert("Registration failed. Please try again.");
      }
    });
  }

  // Login User
  const loginForm = document.querySelector("#loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = document.querySelector("#email").value;
      const password = document.querySelector("#password").value;

      try {
        const response = await fetch(`${API_URL}/api/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (!response.ok) throw new Error(data.message || "Login failed");

        localStorage.setItem("token", data.token);
        localStorage.setItem("email", email);
        alert("Login successful!");
        window.location.href = "dashboard.html";
      } catch (error) {
        alert(error.message);
      }
    });
  }

  // Book Appointment
  const appointmentForm = document.querySelector("#appointmentForm");
  if (appointmentForm) {
    appointmentForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const doctor = document.querySelector("#doctor").value;
      const date = document.querySelector("#date").value;
      const time = document.querySelector("#time").value;
      const userEmail = localStorage.getItem("email");

      if (!userEmail) {
        alert("You must be logged in to book an appointment.");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/book-appointment`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userEmail, doctor, date, time }),
        });

        const data = await response.json();
        alert(data.message);

        if (response.status === 201) window.location.href = "dashboard.html";
      } catch (error) {
        alert("Failed to book appointment. Please try again.");
      }
    });
  }

  // Fetch User Appointments
  const appointmentsList = document.querySelector("#appointmentsList");
  if (appointmentsList) {
    const userEmail = localStorage.getItem("email");

    if (!userEmail) {
      alert("You must be logged in to view appointments.");
      return;
    }

    fetch(`${API_URL}/api/appointments/${userEmail}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch appointments");
        return res.json();
      })
      .then((appointments) => {
        appointmentsList.innerHTML = ""; // Clear previous entries
        if (appointments.length === 0) {
          appointmentsList.innerHTML = "<li>No appointments found.</li>";
          return;
        }
        appointments.forEach((app) => {
          const li = document.createElement("li");
          li.textContent = `${app.doctor} - ${app.date} at ${app.time}`;
          appointmentsList.appendChild(li);
        });
      })
      .catch((error) => {
        alert(error.message);
      });
  }

  // Logout
  const logoutBtn = document.querySelector("#logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("email");
      alert("Logged out successfully!");
      window.location.href = "login.html";
    });
  }
});
