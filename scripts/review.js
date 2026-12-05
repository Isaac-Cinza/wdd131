// 1. Footer: current year and last modified date
const today = new Date();
document.getElementById("currentyear").textContent = today.getFullYear();
document.getElementById("lastModified").textContent = `Last Modification: ${document.lastModified}`;

// 2. Did the visitor really submit the form? (the form data is in the address)
const params = new URLSearchParams(window.location.search);
const hasReview = params.has("product-name");

// 3. Read the counter saved in the browser (0 if nothing is saved yet)
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// 4. Add one review and save it again
if (hasReview) {
    reviewCount++;
    localStorage.setItem("reviewCount", reviewCount);
} else {
    document.querySelector("#confirmation-title").textContent = "No review submitted yet";
}

// 5. Show the counter
document.querySelector("#review-message").textContent =
    `You have completed ${reviewCount} ${reviewCount === 1 ? "review" : "reviews"}.`;