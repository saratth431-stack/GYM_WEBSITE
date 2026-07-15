console.log('FitZone loaded');// ================= BMI CALCULATOR =================

function calculateBMI() {

    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    if (height === "" || weight === "") {
        alert("Please enter both height and weight.");
        return;
    }

    height = parseFloat(height);
    weight = parseFloat(weight);

    if (height <= 0 || weight <= 0) {
        alert("Please enter valid values.");
        return;
    }

    // Convert cm to meters
    let heightInMeter = height / 100;

    // BMI Formula
    let bmi = weight / (heightInMeter * heightInMeter);

    bmi = bmi.toFixed(1);

    let status = "";
    let color = "";

    if (bmi < 18.5) {
        status = "Underweight";
        color = "#17a2b8";
    }
    else if (bmi < 25) {
        status = "Normal Weight";
        color = "#28a745";
    }
    else if (bmi < 30) {
        status = "Overweight";
        color = "#ffc107";
    }
    else {
        status = "Obese";
        color = "#dc3545";
    }

    document.getElementById("bmiValue").innerHTML = bmi;
    document.getElementById("bmiStatus").innerHTML = status;
    document.getElementById("bmiStatus").style.color = color;

}

// ================= RESET =================

function resetBMI() {

    document.getElementById("height").value = "";
    document.getElementById("weight").value = "";

    document.getElementById("bmiValue").innerHTML = "--";
    document.getElementById("bmiStatus").innerHTML = "Waiting...";
    document.getElementById("bmiStatus").style.color = "#ffc107";

}
/* ==========================================
   STICKY NAVBAR
========================================== */

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".custom-navbar");

    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.style.background = "#000";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.4)";
    } else {
        navbar.style.background = "#111";
        navbar.style.boxShadow = "none";
    }

});


/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});


/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(
    ".feature-card, .program-card, .pricing-card, .calculator-card"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const position = element.getBoundingClientRect().top;

        if (position < windowHeight - 120) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all .6s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});


/* ==========================================
   PROGRAM SEARCH
========================================== */

const searchInput = document.getElementById("searchProgram");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".program-card");

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(value)) {

                card.parentElement.style.display = "block";

            } else {

                card.parentElement.style.display = "none";

            }

        });

    });

}


/* ==========================================
   PROGRAM FILTER
========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const category = this.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("btn-danger")
        );

        this.classList.add("btn-danger");

        const cards = document.querySelectorAll(".program-item");

        cards.forEach(card => {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});
/* ==========================================
   BMI CALCULATOR
========================================== */

function calculateBMI() {

    const height = parseFloat(document.getElementById("height")?.value);
    const weight = parseFloat(document.getElementById("weight")?.value);

    if (isNaN(height) || isNaN(weight)) {
        alert("Please enter height and weight.");
        return;
    }

    if (height <= 0 || weight <= 0) {
        alert("Values must be greater than zero.");
        return;
    }

    const bmi = (weight / ((height / 100) * (height / 100))).toFixed(1);

    document.getElementById("bmiValue").innerHTML = bmi;

    const status = document.getElementById("bmiStatus");

    if (bmi < 18.5) {

        status.innerHTML = "Underweight";
        status.style.color = "#17a2b8";

    } else if (bmi < 25) {

        status.innerHTML = "Normal Weight";
        status.style.color = "#28a745";

    } else if (bmi < 30) {

        status.innerHTML = "Overweight";
        status.style.color = "#ffc107";

    } else {

        status.innerHTML = "Obese";
        status.style.color = "#dc3545";

    }

}

/* ==========================================
   RESET BMI
========================================== */

function resetBMI() {

    document.getElementById("height").value = "";
    document.getElementById("weight").value = "";

    document.getElementById("bmiValue").innerHTML = "--";
    document.getElementById("bmiStatus").innerHTML = "Waiting...";
    document.getElementById("bmiStatus").style.color = "#ffc107";

}

/* ==========================================
   PASSWORD TOGGLE
========================================== */

function togglePassword() {

    const password = document.getElementById("password");
    const eye = document.getElementById("eyeIcon");

    if (!password) return;

    if (password.type === "password") {

        password.type = "text";
        eye.classList.replace("fa-eye", "fa-eye-slash");

    } else {

        password.type = "password";
        eye.classList.replace("fa-eye-slash", "fa-eye");

    }

}

/* ==========================================
   LOGIN VALIDATION
========================================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "" || password === "") {

            alert("Please fill in all fields.");
            return;

        }

        if (!emailPattern.test(email)) {

            alert("Enter a valid email address.");
            return;

        }

        if (password.length < 6) {

            alert("Password must contain at least 6 characters.");
            return;

        }

        alert("Login Successful!");

        loginForm.reset();

    });

}

/* ==========================================
   NEWSLETTER
========================================== */

const newsletter = document.getElementById("newsletterForm");

if (newsletter) {

    newsletter.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("newsletterEmail").value;

        if (email === "") {

            alert("Please enter your email.");

            return;

        }

        alert("Thank you for subscribing!");

        newsletter.reset();

    });

}

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (!topBtn) return;

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

if (topBtn) {

    topBtn.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ==========================================
   PAGE LOADER
========================================== */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }

});

/* ==========================================
   BUTTON HOVER EFFECT
========================================== */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mouseenter", function () {

        this.style.transform = "translateY(-3px)";

    });

    button.addEventListener("mouseleave", function () {

        this.style.transform = "translateY(0)";

    });

});

/* ==========================================
   CURRENT YEAR
========================================== */

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

/* ==========================================
   END OF SCRIPT
========================================== */