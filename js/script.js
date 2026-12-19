document.getElementById('year').textContent = new Date().getFullYear();

const links = document.querySelectorAll('.nav ul a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && io.observe(s));
const copyButton = document.querySelector(".copy-email");

if (copyButton) {
    copyButton.addEventListener("click", async () => {
        const email = "hanna.wondwosen.data@gmail.com";

        try {
            await navigator.clipboard.writeText(email);

            copyButton.querySelector("span").textContent = "Copied!";

            setTimeout(() => {
                copyButton.querySelector("span").textContent = "Copy";
            }, 2000);

        } catch (error) {
            alert("Please copy the email manually: " + email);
        }
    });
}




// =====================================
// GLOBAL DARK MODE TOGGLE
// =====================================

const themeToggle = document.getElementById("theme-toggle");

// Restore saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {
    if (!themeToggle) return;

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark
        ? "☀ Light mode"
        : "☾ Dark mode";
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "portfolio-theme",
            isDark ? "dark" : "light"
        );

        updateThemeButton();
    });
}

