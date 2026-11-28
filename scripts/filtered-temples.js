// 1. Footer: current year and last modified date
const today = new Date();
document.getElementById("currentyear").textContent = today.getFullYear();
document.getElementById("lastModified").textContent = `Last Modification: ${document.lastModified}`;

// 2. Hamburger menu (same as the previous assignment)
const menuButton = document.querySelector("#menu");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuButton.classList.toggle("open");
});

// 3. Temple data (the 7 provided objects + 3 new ones)
const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },
    // 3 new temples: replace each PASTE_... value with the real image address (see step 6)

    {
        templeName: "Salt Lake Utah",
        location: "Salt Lake City, Utah, United States",
        dedicated: "1893, April, 6",
        area: 382207,
        imageUrl:
            "https://churchofjesuschristtemples.org/assets/img/temples/salt-lake-temple/salt-lake-temple-75244-main.jpg"
    },
    {
        templeName: "Kinshasa DR Congo",
        location: "Kinshasa, Democratic Republic of the Congo",
        dedicated: "2019, April, 14",
        area: 12000,
        imageUrl:
            "https://www.churchofjesuschrist.org/imgs/8cae06798bb811ec8827eeeeac1ee76df4b07c85/full/800%2C/0/default"
    },
    {
        templeName: "Rome Italy",
        location: "Rome, Italy",
        dedicated: "2019, March, 10",
        area: 41010,
        imageUrl:
            "https://churchofjesuschristtemples.org/assets/img/temples/rome-italy-temple/rome-italy-temple-2642-main.jpg"
    }

];

// 4. Elements of the page
const templeContainer = document.querySelector("#temples");
const pageTitle = document.querySelector("#page-title");
const navLinks = document.querySelectorAll("nav a");

// 5. Get the dedication year as a number ("1888, May, 21" -> 1888)
function getYear(temple) {
    return Number(temple.dedicated.split(",")[0]);
}

// 6. Build the HTML of one temple card (template literal)
function createTempleCard(temple) {
    return `
        <section class="card">
            <h2>${temple.templeName}</h2>
            <p><span class="label">Location:</span> ${temple.location}</p>
            <p><span class="label">Dedicated:</span> ${temple.dedicated}</p>
            <p><span class="label">Size:</span> ${temple.area.toLocaleString("en-US")} sq ft</p>
            <img src="${temple.imageUrl}" alt="${temple.templeName} Temple" loading="lazy" width="400" height="250">
        </section>`;
}

// 7. Display a list of temples (one card per temple)
function displayTemples(list) {
    templeContainer.innerHTML = list.map(createTempleCard).join("");
}

// 8. Return the temples that match the chosen filter
function filterTemples(filter) {
    if (filter === "old") {
        return temples.filter(temple => getYear(temple) < 1900);
    } else if (filter === "new") {
        return temples.filter(temple => getYear(temple) > 2000);
    } else if (filter === "large") {
        return temples.filter(temple => temple.area > 90000);
    } else if (filter === "small") {
        return temples.filter(temple => temple.area < 10000);
    }
    return temples; // "home": all the temples
}

// 9. React to the menu clicks
navLinks.forEach(link => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
        pageTitle.textContent = link.textContent;
        displayTemples(filterTemples(link.dataset.filter));
        nav.classList.remove("open");
        menuButton.classList.remove("open");
    });
});

// 10. Show all the temples when the page loads
displayTemples(temples);