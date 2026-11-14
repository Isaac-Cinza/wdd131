// 1. Copyright year in the first footer paragraph
const today = new Date();
document.getElementById("currentyear").textContent = today.getFullYear();

// 2. Date the document was last modified, in the second paragraph
document.getElementById("lastModified").textContent = `Last Modification: ${document.lastModified}`;

// 3. Hamburger menu: toggle the "open" class on the button and on the nav
const menuButton = document.querySelector("#menu");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuButton.classList.toggle("open");
});