/**
 * Switch between active page sections smoothly
 * @param {string} id - Target section ID
 * @param {boolean} pushToHistory - Record navigation in browser history
 */
function showSection(id, pushToHistory = true) {
    let sections = document.querySelectorAll(".page-section");
    
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove("active");
    });

    // Reveal target section
    const targetSection = document.getElementById(id);
    if (targetSection) {
        setTimeout(() => {
            targetSection.classList.add("active");
        }, 50);
    }

    // Hide dropdown navbar on selection
    const navLinks = document.querySelector(".nav-links");
    if (navLinks) {
        navLinks.classList.remove("active");
    }

    // Scroll back to top smoothly
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Hash tracking
    if (pushToHistory) {
        history.pushState({ sectionId: id }, "", "#" + id);
    }
}

/**
 * Toggle mobile dropdown menu visibility
 */
function toggleMenu() {
    const navLinks = document.querySelector(".nav-links");
    if (navLinks) {
        navLinks.classList.toggle("active");
    }
}

// Browser navigation handlers
window.addEventListener("popstate", function (event) {
    if (event.state && event.state.sectionId) {
        showSection(event.state.sectionId, false);
    } else {
        let hash = window.location.hash.substring(1);
        showSection(hash || "home", false);
    }
});

// Load handler
window.addEventListener("DOMContentLoaded", function () {
    let hash = window.location.hash.substring(1);
    let initialSection = hash || "home";
    history.replaceState({ sectionId: initialSection }, "", "#" + initialSection);
    showSection(initialSection, false);
});