
// ESTechMaint - Main JavaScript file


// SCREEN NAVIGATION

function showScreen(screenId) {
    const screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.classList.remove("active");
    });

    const selectedScreen = document.getElementById(screenId);

    if (selectedScreen) {
        selectedScreen.classList.add("active");
        window.scrollTo(0, 0);
    }

    // Highlight the current section in the bottom bar
    document.querySelectorAll(".nav-item").forEach(function(item) {
        if (item.dataset.screen === screenId) {
            item.classList.add("active");
            item.setAttribute("aria-current", "page");
        } else {
            item.classList.remove("active");
            item.removeAttribute("aria-current");
        }
    });

    if (screenId === "map") {
        initializeMap();

        setTimeout(function() {
            if (serviceMap) {
                serviceMap.invalidateSize();
            }
        }, 150);
    }
}


// SUPPORT FORM

const supportForm = document.getElementById("supportForm");
const formMessage = document.getElementById("formMessage");

supportForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!supportForm.checkValidity()) {
        supportForm.reportValidity();
        return;
    }

    const contactName =
        document.getElementById("contactName").value.trim();

    const equipment =
        document.getElementById("equipment").value;

    const priority =
        document.getElementById("priority").value;

    formMessage.textContent =
        "Thank you, " + contactName +
        "! Your support request for " + equipment +
        " has been submitted successfully. Priority: " +
        priority + ".";

    formMessage.classList.add("visible");
    formMessage.scrollIntoView({ behavior: "smooth", block: "center" });

    supportForm.reset();
});


// MAP VARIABLES

let serviceMap = null;


// MAP INITIALIZATION

function initializeMap() {

    if (serviceMap !== null) {
        return;
    }

    const mapElement = document.getElementById("serviceMap");

    if (!mapElement || typeof L === "undefined") {
        mapElement.innerHTML =
            "The map could not be loaded. Please check your internet connection.";
        return;
    }

    serviceMap = L.map("serviceMap").setView(
        [37.9838, 23.7275],
        11
    );

    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }
    ).addTo(serviceMap);


    // ATHENS SERVICE CENTER

    const athensMarker = L.marker([
        37.9838,
        23.7275
    ]).addTo(serviceMap);

    athensMarker.bindPopup(
        "<strong>Athens Service Center</strong><br>" +
        "Industrial maintenance support.<br>" +
        "Address: Omonia Square area, Athens<br>" +
        "Hours: Mon-Fri 08:00-16:00<br>" +
        "<button onclick=\"requestFromMap('Athens Service Center')\">" +
        "Request Support</button>",
        { maxWidth: 220 }
    );


    // PIRAEUS SERVICE CENTER

    const piraeusMarker = L.marker([
        37.9420,
        23.6465
    ]).addTo(serviceMap);

    piraeusMarker.bindPopup(
        "<strong>Piraeus Service Center</strong><br>" +
        "Technical service and repairs.<br>" +
        "Address: Near the Municipal Theatre, Piraeus<br>" +
        "Hours: Mon-Fri 08:00-16:00<br>" +
        "<button onclick=\"requestFromMap('Piraeus Service Center')\">" +
        "Request Support</button>",
        { maxWidth: 220 }
    );
}


// OPEN SUPPORT FORM FROM MAP

function requestFromMap(locationName) {

    showScreen("support");

    const problemField = document.getElementById("problem");

    problemField.value =
        "I would like support from: " + locationName + ". ";

    problemField.focus();
}


// INITIAL MESSAGE

console.log("ESTechMaint application loaded successfully!");
