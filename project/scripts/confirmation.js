const REQUEST_KEY = "cinzaRequestCount";
const params = new URLSearchParams(window.location.search);
const confirmationTitle = document.querySelector("#confirmation-title");
const confirmationMessage = document.querySelector("#confirmation-message");
const requestCount = document.querySelector("#request-count");
const whatsappLink = document.querySelector("#whatsapp-link");
const emailLink = document.querySelector("#email-link");

function countRequest() {
    let total = Number(localStorage.getItem(REQUEST_KEY)) || 0;
    total++;
    localStorage.setItem(REQUEST_KEY, total);
    return total;
}

function getChosenServices() {
    return params.getAll("services")
        .map(id => services.find(service => service.id === id))
        .filter(Boolean)
        .map(service => service.name);
}

function buildSummary(chosen) {
    const fullName = params.get("full-name");
    const role = params.get("role");
    const deadline = params.get("deadline") || "not specified";
    const message = params.get("message");
    const serviceText = chosen.length > 0 ? chosen.join(", ") : "not specified";
    return `Hello CINZA Research Hub, my name is ${fullName} (${role}). Services: ${serviceText}. Deadline: ${deadline}. Message: ${message}`;
}

if (params.has("full-name")) {
    const chosen = getChosenServices();
    const summary = buildSummary(chosen);
    confirmationTitle.textContent = `Thank you, ${params.get("full-name")}!`;
    confirmationMessage.textContent = `Your request is ready. Send it now so that it reaches CINZA Research Hub: ${summary}`;
    requestCount.textContent = `Requests prepared from this device: ${countRequest()}`;
    whatsappLink.href = `https://wa.me/243808464837?text=${encodeURIComponent(summary)}`;
    emailLink.href = `mailto:isaaccinza730@gmail.com?subject=${encodeURIComponent("Request from the website")}&body=${encodeURIComponent(summary)}`;
    localStorage.removeItem(STORAGE_KEY);
} else {
    confirmationTitle.textContent = "No request found";
    confirmationMessage.textContent = "Open the contact form to prepare a request.";
}
