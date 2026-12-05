const currentYear = new Date().getFullYear();
document.querySelector("#currentyear").textContent = currentYear;
document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;

const menuButton = document.querySelector("#menu");
const siteNav = document.querySelector("#site-nav");

function toggleMenu() {
    const isOpen = siteNav.classList.toggle("open");
    menuButton.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", `${isOpen}`);
}

menuButton.addEventListener("click", toggleMenu);
