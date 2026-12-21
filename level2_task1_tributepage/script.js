

// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");

    const isOpen = navMenu.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Inspirational quotes
const quotes = [
    "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.",
    "Thinking should become your capital asset, no matter whatever ups and downs you come across in your life.",
    "To succeed in your mission, you must have single-minded devotion to your goal.",
    "Excellence happens not by accident. It is a process."
];

let quoteIndex = 0;

const quoteText = document.getElementById("quoteText");
const quoteButton = document.getElementById("quoteButton");

quoteButton.addEventListener("click", () => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteText.textContent = '"' + quotes[quoteIndex] + '"';
});

// Back to top button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Automatically update footer year
document.getElementById("year").textContent = new Date().getFullYear();

console.log("APJ Abdul Kalam Tribute Website Loaded Successfully!");
