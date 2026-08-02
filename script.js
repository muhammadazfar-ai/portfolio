// Main section switching function with history tracking
function showSection(id, pushToHistory = true) {
    let sections = document.querySelectorAll(".page-section");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    const targetSection = document.getElementById(id);
    if (targetSection) {
        targetSection.classList.add("active");
    }

    document.querySelector(".nav-links").classList.remove("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Pushes the opened section ID into the browser history stack
    if (pushToHistory) {
        history.pushState({ sectionId: id }, "", "#" + id);
    }
}

// Mobile menu toggle
function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

// Fixes the Back/Forward browser button navigation
window.addEventListener("popstate", function (event) {
    if (event.state && event.state.sectionId) {
        showSection(event.state.sectionId, false);
    } else {
        let hash = window.location.hash.substring(1);
        showSection(hash || "home", false);
    }
});

// Handles direct page reloads or section links (e.g. portfolio.com/#skills)
window.addEventListener("DOMContentLoaded", function () {
    let hash = window.location.hash.substring(1);
    let initialSection = hash || "home";
    history.replaceState({ sectionId: initialSection }, "", "#" + initialSection);
    showSection(initialSection, false);
});