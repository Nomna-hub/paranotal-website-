const menuToggle = document.getElementById("menuToggle");
        const navLinks = document.getElementById("navLinks");

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "×" : "☰";
            menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        });

        navLinks.addEventListener("click", (event) => {
            const link = event.target.closest("a");
            if (!link) return;

            if (link.hash) {
                navLinks.querySelectorAll("a[href^='#']").forEach((navLink) => {
                    const isActive = navLink === link;
                    navLink.classList.toggle("active", isActive);
                    if (isActive) {
                        navLink.setAttribute("aria-current", "location");
                    } else {
                        navLink.removeAttribute("aria-current");
                    }
                });
            }

            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
            menuToggle.textContent = "☰";
        });

        const themeToggle = document.getElementById("themeToggle");
        const savedTheme = localStorage.getItem("theme");
        document.body.classList.toggle("light-mode", savedTheme === "light");

        const updateThemeToggleLabel = () => {
            const isLight = document.body.classList.contains("light-mode");
            const label = isLight ? "Switch to dark mode" : "Switch to light mode";
            themeToggle.setAttribute("aria-label", label);
            themeToggle.setAttribute("title", label);
        };

        updateThemeToggleLabel();

        themeToggle.addEventListener("click", () => {
            const isLight = document.body.classList.toggle("light-mode");
            localStorage.setItem("theme", isLight ? "light" : "dark");
            updateThemeToggleLabel();
        });
