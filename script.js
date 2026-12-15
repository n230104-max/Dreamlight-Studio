const services = [
    { icon: "fa-camera", name: "Wedding Photography" },
    { icon: "fa-user", name: "Portrait Shoots" },
    { icon: "fa-calendar-days", name: "Events" },
    { icon: "fa-clapperboard", name: "Pre-Wedding Shoots" },
    { icon: "fa-video", name: "Candid Photography" },
    { icon: "fa-play", name: "Productions" }
];

const serviceContainer =
    document.getElementById("service-container");

services.forEach(function(service) {

    const card = document.createElement("div");

    card.className = "service-card";

    card.innerHTML = `
        <i class="fa-solid ${service.icon}"></i>
        <h3>${service.name}</h3>
    `;

    serviceContainer.appendChild(card);

});

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name.length < 3) {
        formMessage.textContent = "Name must contain at least 3 characters.";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formMessage.textContent = "Please enter a valid email.";
    }
    else if (message.length < 10) {
        formMessage.textContent = "Message must contain at least 10 characters.";
    }
    else {
        formMessage.textContent = "Thank you! Your enquiry has been submitted.";
        contactForm.reset();
    }

});

// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

    // TIME-BASED GREETING

let currentHour = new Date().getHours();

let greeting;

if (currentHour < 12) {
    greeting = "Good Morning! Welcome to Dreamlight Studios.";
}
else if (currentHour < 17) {
    greeting = "Good Afternoon! Welcome to Dreamlight Studios.";
}
else {
    greeting = "Good Evening! Welcome to Dreamlight Studios.";
}

document.getElementById("greeting").textContent = greeting;

// DARK AND LIGHT THEME TOGGLE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️ Light Mode";
    }
    else {
        themeToggle.textContent = "🌙 Dark Mode";
    }

});
