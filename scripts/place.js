// JS 1: footer with the current year and the last modified date
const today = new Date();
document.getElementById("currentyear").textContent = today.getFullYear();
document.getElementById("lastModified").textContent = `Last Modification: ${document.lastModified}`;

// JS 2.2: static values (same as the ones displayed in the Weather section)
const temperature = 10; // °C
const windSpeed = 5; // km/h

// JS 2.3: calculateWindChill, one line of code (metric formula)
function calculateWindChill(temp, speed) {
    return 13.12 + 0.6215 * temp - 11.37 * speed ** 0.16 + 0.3965 * temp * speed ** 0.16;
}

// JS 2.4: call the function only if the conditions are met, otherwise "N/A"
let windChill = "N/A";
if (temperature <= 10 && windSpeed > 4.8) {
    windChill = `${calculateWindChill(temperature, windSpeed).toFixed(1)} °C`;
}

// JS 2.1: display the result in the Weather section when the page loads
document.getElementById("windchill").textContent = windChill;