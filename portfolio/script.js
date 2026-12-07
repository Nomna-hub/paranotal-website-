const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.querySelector(".header");
const scrollProgress = document.getElementById("scrollProgress");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "×" : "☰";
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

const setActiveNavLink = (targetLink) => {
    if (!targetLink || !targetLink.hash) return;
    navLinks.querySelectorAll("a[href^='#']").forEach((navLink) => {
        const isActive = navLink === targetLink;
        navLink.classList.toggle("active", isActive);
        if (isActive) {
            navLink.setAttribute("aria-current", "location");
        } else {
            navLink.removeAttribute("aria-current");
        }
    });
};

navLinks.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;

    setActiveNavLink(link);

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.textContent = "☰";
});

// Theme toggle (Warm Ivory default, Dark Espresso optional)
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
document.body.classList.toggle("dark-mode", savedTheme === "dark");

const updateThemeToggleLabel = () => {
    const isDark = document.body.classList.contains("dark-mode");
    const label = isDark ? "Switch to light mode" : "Switch to dark mode";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
};

updateThemeToggleLabel();

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeToggleLabel();
});

// Scroll progress bar, sticky header shadow & active section highlight
const sections = document.querySelectorAll("section[id], footer[id]");
const navAnchors = navLinks.querySelectorAll("a[href^='#']");

const handleScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollProgress) {
        const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        scrollProgress.style.width = `${progress}%`;
    }

    if (header) {
        header.classList.toggle("scrolled", scrollTop > 10);
    }

    const scrollPosition = scrollTop + 140;
    sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollPosition >= top && scrollPosition < top + height) {
            navAnchors.forEach((anchor) => {
                const match = anchor.getAttribute("href") === `#${id}`;
                anchor.classList.toggle("active", match);
                if (match) {
                    anchor.setAttribute("aria-current", "location");
                } else {
                    anchor.removeAttribute("aria-current");
                }
            });
        }
    });
};

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// Smooth reveal animation using IntersectionObserver
const revealItems = document.querySelectorAll(".reveal-item");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px",
        }
    );

    revealItems.forEach((item) => observer.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
}