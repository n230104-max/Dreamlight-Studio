// SERVICES ARRAY

const services = [
    {
        name: "Wedding Photography",
        description: "Beautiful memories of your special day.",
        price: 30000,
        image: "Images/wedding.jpg.jpeg"
    },
    {
        name: "Bridal Portraits",
        description: "Elegant portraits of the bride.",
        price: 10000,
        image: "Images/bridal.jpg.jpeg"
    },
    {
        name: "Pre-Wedding Shoots",
        description: "Capture your love story before the wedding.",
        price: 15000,
        image: "Images/prewedding.jpg.jpeg"
    },
    {
        name: "Wedding Decorations",
        description: "Capture every beautiful decoration detail.",
        price: 8000,
        image: "Images/decoration.jpg.jpeg"
    },
    {
        name: "Candid Photography",
        description: "Natural smiles and unforgettable moments.",
        price: 12000,
        image: "Images/candid.jpg.jpeg"
    },
    {
        name: "Event Photography",
        description: "Professional photography for special events.",
        price: 18000,
        image: "Images/events.jpg.jpeg"
    }
];


// DISPLAY SERVICE CARDS

const serviceContainer = document.getElementById("serviceContainer");

if (serviceContainer) {
    let bookingCount = 0;

const bookingsButton = document.getElementById("bookingsButton");

    services.forEach(function(service) {
        
        const card = document.createElement("article");
        card.className = "service-card";

        card.innerHTML = `
            <img src="${service.image}" alt="${service.name}">
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <h4>₹${service.price.toLocaleString("en-IN")}</h4>
            <button class="add-cart">Enquire Now</button>
        `;

        serviceContainer.appendChild(card);

    });

} else {
    console.error("Service container not found. Check the HTML ID.");
}



// BOOKINGS COUNTER

let bookingCount = 0;

const bookingsButton = document.getElementById("bookingsButton");
const bookingMessage = document.getElementById("bookingMessage");

const enquireButtons = document.querySelectorAll(".add-cart");

enquireButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        bookingCount++;

        bookingsButton.textContent = "Bookings (" + bookingCount + ")";

        const selectedService = services[index];

        bookingMessage.textContent =
            selectedService.name + " added to your booking enquiries!";

    });

});


/* CONTACT FORM VALIDATION */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name.length < 3) {
        formMessage.textContent = "Name must contain at least 3 characters.";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formMessage.textContent = "Please enter a valid email.";
    }
    else if (!/^[0-9]{10}$/.test(phone)) {
        formMessage.textContent = "Enter a valid 10-digit phone number.";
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



/* BACK TO TOP BUTTON */

const backTopButton = document.querySelector(".back-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backTopButton.classList.add("show");
    } else {
        backTopButton.classList.remove("show");
    }

});



// Welcome Message
alert("Welcome to Dreamlight Studios!");

// Personalized Greeting
const visitorName = prompt("Please enter your name:");

if (visitorName && visitorName.trim() !== "") {
    alert("Hello " + visitorName.trim() +
          "! Welcome to Dreamlight Studios.");
} else {
    alert("Welcome, valued visitor!");
}

// External Link Confirmation
const externalLinks = document.querySelectorAll(".external-link");

externalLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        const confirmVisit = confirm(
            "You are leaving Dreamlight Studios. Do you want to continue?"
        );

        if (!confirmVisit) {
            event.preventDefault();
        }
    });
});

// Photography Services Confirmation
let choice = confirm(
    "Would you like to explore our photography services?"
);

if (choice === true) {
    alert("Great! Explore our beautiful photography services.");
} else {
    alert("Thank you for visiting our website!");
}

// Background Music On/Off
const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function() {

    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicButton.textContent = "Music Off";
    } else {
        backgroundMusic.pause();
        musicButton.textContent = "Music On";
    }

});