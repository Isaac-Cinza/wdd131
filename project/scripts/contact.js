const serviceChoices = document.querySelector("#service-choices");
const choiceNote = document.querySelector("#choice-note");

function createChoice(service, checked) {
    return `
        <div class="check">
            <input type="checkbox" id="service-${service.id}" name="services" value="${service.id}"${checked ? " checked" : ""}>
            <label for="service-${service.id}">${service.name}</label>
        </div>`;
}

function showChoices() {
    const saved = getSavedServices();
    serviceChoices.innerHTML = services.map(service => createChoice(service, saved.includes(service.id))).join("");
    choiceNote.textContent = saved.length > 0
        ? `${saved.length} service(s) pre-selected from your saved list.`
        : "Tick the services you are interested in.";
}

showChoices();
