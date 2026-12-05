const serviceGrid = document.querySelector("#service-grid");
const filterButtons = document.querySelectorAll(".filter");
const resultCount = document.querySelector("#result-count");

function createServiceCard(service, saved) {
    const isSaved = saved.includes(service.id);
    return `
        <article class="card">
            <img src="images/${service.category}.svg" alt="" width="240" height="140" loading="lazy">
            <h2>${service.name}</h2>
            <p class="tag">${categoryLabels[service.category]}</p>
            <p>${service.summary}</p>
            <ul>${service.includes.map(item => `<li>${item}</li>`).join("")}</ul>
            <button type="button" class="save" data-id="${service.id}" aria-pressed="${isSaved}">${isSaved ? "Saved for my request" : "Save for my request"}</button>
        </article>`;
}

function showServices(category) {
    const saved = getSavedServices();
    const list = category === "all" ? services : services.filter(service => service.category === category);
    serviceGrid.innerHTML = list.map(service => createServiceCard(service, saved)).join("");
    resultCount.textContent = `Showing ${list.length} of ${services.length} services`;
}

function toggleSaved(id) {
    const saved = getSavedServices();
    const updated = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    saveServices(updated);
    return updated.includes(id);
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => item.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        showServices(button.dataset.category);
    });
});

serviceGrid.addEventListener("click", event => {
    const button = event.target.closest(".save");
    if (!button) {
        return;
    }
    const nowSaved = toggleSaved(button.dataset.id);
    button.setAttribute("aria-pressed", `${nowSaved}`);
    button.textContent = nowSaved ? "Saved for my request" : "Save for my request";
});

showServices("all");
