
// ==========================================
// BUSGO - BUS BOOKING MANAGEMENT SYSTEM
// COMPLETE UPDATED APP.JS
// ==========================================

const API = "/api/v1/bus-bookings";

let allBookingsCache = [];
let editingBookingId = null;
let currentSearch = "";
let selectedSeat = null;
let bookedSeats = [];

const TOTAL_SEATS = 40;

let activeFilters = {
    busType: "",
    travelDate: "",
    source: "",
    destination: ""
};

// ==========================================
// KARNATAKA DISTRICTS
// ==========================================

const karnatakaDistricts = [
    "Bagalkote",
    "Ballari",
    "Belagavi",
    "Bengaluru Rural",
    "Bengaluru South",
    "Bengaluru Urban",
    "Bidar",
    "Chamarajanagar",
    "Chikkaballapura",
    "Chikkamagaluru",
    "Chitradurga",
    "Dakshina Kannada",
    "Davanagere",
    "Dharwad",
    "Gadag",
    "Hassan",
    "Haveri",
    "Kalaburagi",
    "Kodagu",
    "Kolar",
    "Koppal",
    "Mandya",
    "Mysuru",
    "Raichur",
    "Shivamogga",
    "Tumakuru",
    "Udupi",
    "Uttara Kannada",
    "Vijayanagara",
    "Vijayapura",
    "Yadgir"
];

function populateDistricts() {

    const source = document.getElementById("source");
    const destination = document.getElementById("destination");

    if (!source || !destination) return;

    const previousSource = source.value;
    const previousDestination = destination.value;

    source.innerHTML = '<option value="">Select Source District</option>';
    destination.innerHTML = '<option value="">Select Destination District</option>';

    karnatakaDistricts.forEach(district => {

        const sourceOption = document.createElement("option");
        sourceOption.value = district;
        sourceOption.textContent = district;
        source.appendChild(sourceOption);

        const destinationOption = document.createElement("option");
        destinationOption.value = district;
        destinationOption.textContent = district;
        destination.appendChild(destinationOption);

    });

    if (karnatakaDistricts.includes(previousSource)) {
        source.value = previousSource;
    }

    if (karnatakaDistricts.includes(previousDestination)) {
        destination.value = previousDestination;
    }

}

// ==========================================
// BUS NUMBER LIST
// ==========================================

const busNumbers = [
    "KA-01-1234",
    "KA-02-2345",
    "KA-03-3456",
    "KA-04-4567",
    "KA-05-5678",
    "KA-06-6789",
    "KA-07-7890",
    "KA-08-8901",
    "KA-09-9012",
    "KA-10-0123"
];

function populateBusNumbers() {

    const busNumberSelect = document.getElementById("busNumber");

    if (!busNumberSelect) return;

    const previousValue = busNumberSelect.value;

    busNumberSelect.innerHTML =
        '<option value="">Select Bus Number</option>';

    busNumbers.forEach(number => {

        const option = document.createElement("option");

        option.value = number;
        option.textContent = number;

        busNumberSelect.appendChild(option);

    });

    if (busNumbers.includes(previousValue)) {
        busNumberSelect.value = previousValue;
    }

}

// ==========================================
// GENDER SELECTION
// ==========================================

function clearGenderSelection() {

    document.querySelectorAll('input[name="gender"]').forEach(radio => {
        radio.checked = false;
    });

}

// ==========================================
// BOOKING ID GENERATOR
// ==========================================

function generateBookingCode() {

    const storageKey = "busgo_booking_sequence";

    const currentSequence = Number(
        localStorage.getItem(storageKey) || 1000
    );

    const nextNumber = currentSequence + 1;

    localStorage.setItem(storageKey, String(nextNumber));

    return `BG-${String(nextNumber).padStart(4, "0")}`;

}

// ==========================================
// COMMON HELPERS
// ==========================================

function getBookingId(booking) {

    return booking?.id ??
        booking?.bookingId ??
        booking?.bookingID ??
        booking?.booking_id ??
        null;

}

function getBookingCode(booking) {

    return booking?.bookingCode ??
        booking?.bookingCodeId ??
        booking?.bookingReference ??
        booking?.booking_reference ??
        "";

}

function formatBusType(type) {

    if (type === "SLEEPER") return "Sleeper";

    if (type === "NON_SLEEPER") return "Non-Sleeper";

    return type || "-";

}

function formatDate(date) {

    return date || "-";

}

function formatFare(fare) {

    return `₹${Number(fare || 0).toLocaleString("en-IN")}`;

}

function setText(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }

}

function setInputValue(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.value = value ?? "";
    }

}

function escapeHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}

// ==========================================
// SUCCESS AND ERROR MESSAGES
// ==========================================

function showMessage(message, type = "success") {

    const box =
        document.getElementById("alertBox") ||
        document.getElementById("messageBox");

    if (!box) {
        alert(message);
        return;
    }

    const alertType = type === "error" ? "danger" : "success";

    box.innerHTML = `
        <div class="alert alert-${alertType} alert-dismissible fade show shadow-sm"
             role="alert">

            <strong>${type === "error" ? "Error!" : "Success!"}</strong>

            ${escapeHTML(message)}

            <button type="button"
                    class="btn-close"
                    data-bs-dismiss="alert">
            </button>

        </div>
    `;

    box.style.display = "block";

    setTimeout(() => {
        box.innerHTML = "";
    }, 6000);

}

// ==========================================
// API REQUEST
// ==========================================

async function apiRequest(url, options = {}) {

    const response = await fetch(url, {

        ...options,

        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        }

    });

    if (!response.ok) {

        const message = await response.text();

        throw new Error(message || `HTTP ${response.status}`);

    }

    if (response.status === 204) {
        return null;
    }

    const responseText = await response.text();

    return responseText ? JSON.parse(responseText) : null;

}

// ==========================================
// NAVIGATION
// ==========================================

function showSection(sectionId) {

    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });

    const section = document.getElementById(sectionId);

    if (section) {
        section.classList.add("active");
    }

}

function setActiveLink(index) {

    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {
        link.classList.remove("active");
    });

    if (links[index]) {
        links[index].classList.add("active");
    }

}

function showDashboard() {

    showSection("dashboardSection");

    setActiveLink(0);

    loadDashboard();

}

function showNewBooking() {

    showSection("bookingFormSection");

    setActiveLink(1);

    showBookingForm();

}

function showAllBookings() {

    showSection("allBookingsSection");

    setActiveLink(2);

    loadAllBookings();

}

// ==========================================
// DASHBOARD
// ==========================================

async function loadDashboard() {

    try {

        const bookings = await apiRequest(API);

        const safeBookings = Array.isArray(bookings) ? bookings : [];

        const now = new Date();

        const today =
            `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

        const totalBookings = safeBookings.length;

        const todayBookings = safeBookings.filter(booking =>
            booking.travelDate === today &&
            booking.status !== "CANCELLED"
        ).length;

        const totalFare = safeBookings
            .filter(booking => booking.status !== "CANCELLED")
            .reduce((sum, booking) =>
                sum + Number(booking.ticketFare || 0), 0
            );

        const upcomingJourneys = safeBookings.filter(booking =>
            booking.travelDate >= today &&
            booking.status !== "CANCELLED"
        ).length;

        setText("totalBookings", totalBookings);

        setText("todayBookings", todayBookings);

        setText("totalFare", formatFare(totalFare));

        setText("upcomingJourneys", upcomingJourneys);

        renderRecentBookings(safeBookings);

    } catch (error) {

        console.error("Dashboard error:", error);

        showMessage("Unable to load dashboard.", "error");

    }

}

// ==========================================
// RECENT BOOKINGS
// ==========================================

function renderRecentBookings(bookings) {

    const table = document.getElementById("recentBookingsTable");

    if (!table) return;

    if (!bookings.length) {

        table.innerHTML = `
            <tr>
                <td colspan="8" class="text-center">
                    No bookings available.
                </td>
            </tr>
        `;

        return;

    }

    const sorted = [...bookings].sort((a, b) =>
        Number(getBookingId(b) || 0) -
        Number(getBookingId(a) || 0)
    );

    table.innerHTML = sorted.slice(0, 5).map(booking => {

        const displayId =
            getBookingCode(booking) ||
            getBookingId(booking) ||
            "-";

        return `
            <tr>
                <td><strong>${escapeHTML(displayId)}</strong></td>
                <td>${escapeHTML(booking.passengerName)}</td>
                <td>${escapeHTML(booking.busNumber)}</td>
                <td>
                    ${escapeHTML(booking.source)}
                    →
                    ${escapeHTML(booking.destination)}
                </td>
                <td>${formatDate(booking.travelDate)}</td>
                <td>${escapeHTML(booking.seatNumber)}</td>
                <td>${formatFare(booking.ticketFare)}</td>
                <td>${statusBadge(booking.status)}</td>
            </tr>
        `;

    }).join("");

}

// ==========================================
// ALL BOOKINGS
// ==========================================

async function loadAllBookings() {

    try {

        const bookings = await apiRequest(API);

        allBookingsCache = Array.isArray(bookings) ? bookings : [];

        applyFiltersAndSort();

    } catch (error) {

        console.error("Load bookings error:", error);

        showMessage("Unable to load bookings.", "error");

    }

}

// ==========================================
// STATUS BADGE
// ==========================================

function statusBadge(status) {

    const value = status || "CONFIRMED";

    const className = value.toLowerCase();

    return `
        <span class="status-badge ${escapeHTML(className)}">
            ${escapeHTML(value)}
        </span>
    `;

}

// ==========================================
// RENDER ALL BOOKINGS
// ==========================================

function renderBookings(bookings) {

    const table = document.getElementById("allBookingsTable");

    if (!table) return;

    if (!bookings.length) {

        table.innerHTML = `
            <tr>
                <td colspan="11" class="text-center">
                    No bookings found.
                </td>
            </tr>
        `;

        setText("searchResultCount", "0 bookings found");

        return;

    }

    table.innerHTML = bookings.map(booking => {

        const id = getBookingId(booking);

        const displayId =
            getBookingCode(booking) ||
            id ||
            "-";

        return `
            <tr>

                <td><strong>${escapeHTML(displayId)}</strong></td>

                <td>${escapeHTML(booking.passengerName)}</td>

                <td>${escapeHTML(booking.busNumber)}</td>

                <td>${formatBusType(booking.busType)}</td>

                <td>${escapeHTML(booking.source)}</td>

                <td>${escapeHTML(booking.destination)}</td>

                <td>${formatDate(booking.travelDate)}</td>

                <td>${escapeHTML(booking.seatNumber)}</td>

                <td>${formatFare(booking.ticketFare)}</td>

                <td>${statusBadge(booking.status)}</td>

                <td>
                    <div class="action-buttons">

                        <button
                            class="btn btn-secondary"
                            ${id == null ? "disabled" : ""}
                            onclick="editBooking('${escapeHTML(id)}')">
                            Edit
                        </button>

                        <button
                            class="btn btn-danger"
                            ${id == null ? "disabled" : ""}
                            onclick="deleteBooking('${escapeHTML(id)}')">
                            Delete
                        </button>

                    </div>
                </td>

            </tr>
        `;

    }).join("");

    setText(
        "searchResultCount",
        `${bookings.length} bookings found`
    );

}

// ==========================================
// DELETE BOOKING
// ==========================================

async function deleteBooking(id) {

    if (id === undefined || id === null || id === "") {

        showMessage("Booking ID is missing!", "error");

        return;

    }

    const confirmed = confirm(
        `Delete booking ID ${id}?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    try {

        await apiRequest(`${API}/${id}`, {
            method: "DELETE"
        });

        showMessage(
            `Booking ID ${id} deleted successfully!`,
            "success"
        );

        await loadAllBookings();

        await loadDashboard();

    } catch (error) {

        console.error("Delete error:", error);

        showMessage(
            `Failed to delete booking ID ${id}.`,
            "error"
        );

    }

}

// ==========================================
// EDIT BOOKING
// ==========================================

async function editBooking(id) {

    if (id == null) {

        showMessage("Booking ID is unavailable.", "error");

        return;

    }

    try {

        const booking = await apiRequest(`${API}/${id}`);

        editingBookingId = id;

        showSection("bookingFormSection");

        setActiveLink(1);

        setText("bookingFormTitle", `Edit Booking #${id}`);

        setInputValue(
            "bookingDisplayId",
            getBookingCode(booking) || "Existing Booking"
        );

        setInputValue("passengerName", booking.passengerName || "");

        // Restore saved gender only while editing
        document.querySelectorAll('input[name="gender"]').forEach(radio => {
            radio.checked = radio.value === (booking.gender || "");
        });

        setInputValue("busNumber", booking.busNumber || "");

        setInputValue("busType", booking.busType || "");

        setInputValue("source", booking.source || "");

        setInputValue("destination", booking.destination || "");

        validateDistricts();

        setInputValue("travelDate", booking.travelDate || "");

        setInputValue("seatNumber", booking.seatNumber || "");

        setInputValue("ticketFare", booking.ticketFare || "");

        selectedSeat = booking.seatNumber
            ? String(booking.seatNumber)
            : null;

        setText(
            "selectedSeatDisplay",
            `Selected Seat: ${selectedSeat || "None"}`
        );

        validatePassengerName();

        await loadAvailableSeats();

    } catch (error) {

        console.error("Edit error:", error);

        showMessage(
            "Unable to load booking for editing.",
            "error"
        );

    }

}

// ==========================================
// NEW BOOKING FORM
// ==========================================

function showBookingForm() {

    editingBookingId = null;

    selectedSeat = null;

    bookedSeats = [];

    const form = document.getElementById("busBookingForm");

    if (form) {
        form.reset();
    }

    // Clear gender for every new booking
    clearGenderSelection();

    const passengerName = document.getElementById("passengerName");

    if (passengerName) {
        passengerName.setCustomValidity("");
    }

    const passengerError = document.getElementById("passengerNameError");

    if (passengerError) {
        passengerError.textContent = "";
    }

    const destination = document.getElementById("destination");

    if (destination) {
        destination.setCustomValidity("");
    }

    const generatedCode = generateBookingCode();

    setInputValue("bookingDisplayId", generatedCode);

    setText("bookingFormTitle", "New Bus Booking");

    setText("selectedSeatDisplay", "Selected Seat: None");

    setInputValue("seatNumber", "");

    setInputValue("ticketFare", "");

    const seatLayout = document.getElementById("seatLayout");

    if (seatLayout) {

        seatLayout.innerHTML = `
            <p class="seat-empty-message">
                Enter bus number and travel date to load seats.
            </p>
        `;

    }

}

// ==========================================
// PASSENGER NAME VALIDATION
// ==========================================

function setupPassengerNameValidation() {

    const nameInput = document.getElementById("passengerName");

    const errorMessage = document.getElementById("passengerNameError");

    if (!nameInput) {

        console.error("Passenger name input not found!");

        return;

    }

    // Remove invalid characters immediately while typing
    nameInput.addEventListener("input", function () {

        let value = this.value;

        // Allow only English letters and spaces
        value = value.replace(/[^A-Za-z ]/g, "");

        // Remove leading spaces
        value = value.replace(/^\s+/, "");

        // Replace multiple spaces with one space
        value = value.replace(/ {2,}/g, " ");

        this.value = value;

        this.setCustomValidity("");

        if (errorMessage) {
            errorMessage.textContent = "";
        }

    });

    // Remove trailing spaces when leaving the field
    nameInput.addEventListener("blur", function () {

        this.value = this.value.trim();

        validatePassengerName();

    });

}

// ==========================================
// VALIDATE PASSENGER NAME BEFORE SAVING
// ==========================================

function validatePassengerName() {

    const nameInput = document.getElementById("passengerName");

    const errorMessage = document.getElementById("passengerNameError");

    if (!nameInput) return false;

    const name = nameInput.value.trim();

    const namePattern = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

    const valid = namePattern.test(name);

    if (!valid) {

        nameInput.setCustomValidity(
            "Only English letters and single spaces are allowed."
        );

        if (errorMessage) {
            errorMessage.textContent =
                "Only English letters and single spaces are allowed.";
        }

        return false;

    }

    nameInput.setCustomValidity("");

    if (errorMessage) {
        errorMessage.textContent = "";
    }

    return true;

}

// ==========================================
// SOURCE AND DESTINATION VALIDATION
// ==========================================

function validateDistricts() {

    const source = document.getElementById("source");

    const destination = document.getElementById("destination");

    if (!source || !destination) return true;

    const sameDistrict =
        source.value !== "" &&
        destination.value !== "" &&
        source.value === destination.value;

    destination.setCustomValidity(
        sameDistrict
            ? "Source and Destination cannot be the same district."
            : ""
    );

    return !sameDistrict;

}

// ==========================================
// SAVE / UPDATE BOOKING
// ==========================================

async function saveBooking(event) {

    event.preventDefault();

    const form = document.getElementById("busBookingForm");

    // Validate passenger name
    if (!validatePassengerName()) {

        form.reportValidity();

        return;

    }

    // Validate source and destination
    if (!validateDistricts()) {

        form.reportValidity();

        return;

    }

    // Validate all required HTML fields
    if (!form.reportValidity()) {
        return;
    }

    // Validate gender
    const selectedGender =
        document.querySelector('input[name="gender"]:checked');

    if (!selectedGender) {

        showMessage("Please select a gender.", "error");

        return;

    }

    const bookingCode =
        document.getElementById("bookingDisplayId")?.value || "";

    const booking = {

        bookingCode: bookingCode,

        passengerName:
            document.getElementById("passengerName").value.trim(),

        gender: selectedGender.value,

        busNumber:
            document.getElementById("busNumber").value.trim(),

        busType:
            document.getElementById("busType").value,

        source:
            document.getElementById("source").value,

        destination:
            document.getElementById("destination").value,

        travelDate:
            document.getElementById("travelDate").value,

        seatNumber:
            document.getElementById("seatNumber").value,

        ticketFare:
            Number(document.getElementById("ticketFare").value)

    };

    if (!booking.seatNumber) {

        showMessage("Please select a seat.", "error");

        return;

    }

    try {

        if (editingBookingId !== null) {

            const currentId = editingBookingId;

            await apiRequest(`${API}/${currentId}`, {

                method: "PUT",

                body: JSON.stringify(booking)

            });

            showMessage(
                `Booking ID ${currentId} updated successfully!`,
                "success"
            );

        } else {

            await apiRequest(API, {

                method: "POST",

                body: JSON.stringify(booking)

            });

            showMessage(
                `Booking ${bookingCode} successfully created!`,
                "success"
            );

        }

        editingBookingId = null;

        showSection("dashboardSection");

        setActiveLink(0);

        await loadDashboard();

        await loadAllBookings();

    } catch (error) {

        console.error("Save booking error:", error);

        showMessage(
            error.message || "Failed to save booking.",
            "error"
        );

    }

}

// ==========================================
// SEAT SELECTION
// ==========================================

async function loadAvailableSeats() {

    const busNumber =
        document.getElementById("busNumber")?.value.trim();

    const travelDate =
        document.getElementById("travelDate")?.value;

    if (!busNumber || !travelDate) return;

    const layout = document.getElementById("seatLayout");

    if (!layout) return;

    layout.innerHTML = `
        <p class="seat-empty-message">Loading seats...</p>
    `;

    try {

        const bookings = await apiRequest(API);

        const safeBookings = Array.isArray(bookings) ? bookings : [];

        bookedSeats = safeBookings

            .filter(booking =>
                booking.busNumber === busNumber &&
                booking.travelDate === travelDate &&
                booking.status !== "CANCELLED" &&
                String(getBookingId(booking)) !== String(editingBookingId)
            )

            .map(booking => String(booking.seatNumber));

        renderSeatLayout();

    } catch (error) {

        console.error("Seat loading error:", error);

        layout.innerHTML = `
            <p class="seat-empty-message">
                Unable to load seats.
            </p>
        `;

    }

}

// ==========================================
// RENDER SEAT LAYOUT
// ==========================================

function renderSeatLayout() {

    const layout = document.getElementById("seatLayout");

    if (!layout) return;

    let html = `
        <div class="driver-box">🚘 Driver</div>
        <div class="seat-grid">
    `;

    for (let i = 1; i <= TOTAL_SEATS; i++) {

        const seat = String(i);

        const isBooked = bookedSeats.includes(seat);

        const isSelected = selectedSeat === seat;

        let seatClass = "available";

        if (isBooked) {
            seatClass = "booked";
        }

        if (isSelected) {
            seatClass = "selected";
        }

        html += `
            <button
                type="button"
                class="seat ${seatClass}"
                ${isBooked ? "disabled" : ""}
                onclick="selectSeat('${seat}')">
                ${seat}
            </button>
        `;

    }

    html += "</div>";

    layout.innerHTML = html;

}

// ==========================================
// SELECT SEAT
// ==========================================

function selectSeat(seat) {

    if (bookedSeats.includes(String(seat))) {

        showMessage("This seat is already booked.", "error");

        return;

    }

    selectedSeat = String(seat);

    setInputValue("seatNumber", selectedSeat);

    setText(
        "selectedSeatDisplay",
        `Selected Seat: ${selectedSeat}`
    );

    renderSeatLayout();

    calculateFare();

}

// ==========================================
// FARE CALCULATION
// ==========================================

function calculateFare() {

    const busType =
        document.getElementById("busType")?.value;

    const fareInput =
        document.getElementById("ticketFare");

    if (!fareInput) return;

    let fare = 0;

    if (busType === "NON_SLEEPER") {

        fare = 500;

    } else if (busType === "SLEEPER") {

        fare = 1000;

    }

    fareInput.value = fare;

}

// ==========================================
// SEARCH, FILTER AND SORT
// ==========================================

function applyFiltersAndSort() {

    let bookings = [...allBookingsCache];

    // SEARCH
    if (currentSearch) {

        const search = currentSearch.toLowerCase();

        bookings = bookings.filter(booking => {

            return [

                getBookingId(booking),

                getBookingCode(booking),

                booking.passengerName,

                booking.busNumber,

                booking.source,

                booking.destination,

                booking.seatNumber,

                booking.status

            ].some(value =>
                String(value || "").toLowerCase().includes(search)
            );

        });

    }

    // BUS TYPE FILTER
    if (activeFilters.busType) {

        bookings = bookings.filter(booking =>
            booking.busType === activeFilters.busType
        );

    }

    // DATE FILTER
    if (activeFilters.travelDate) {

        bookings = bookings.filter(booking =>
            booking.travelDate === activeFilters.travelDate
        );

    }

    // SOURCE FILTER
    if (activeFilters.source) {

        bookings = bookings.filter(booking =>
            booking.source?.toLowerCase().includes(
                activeFilters.source.toLowerCase()
            )
        );

    }

    // DESTINATION FILTER
    if (activeFilters.destination) {

        bookings = bookings.filter(booking =>
            booking.destination?.toLowerCase().includes(
                activeFilters.destination.toLowerCase()
            )
        );

    }

    // SORT
    const sortValue =
        document.getElementById("bookingSort")?.value;

    switch (sortValue) {

        case "newest":

            bookings.sort((a, b) =>
                Number(getBookingId(b) || 0) -
                Number(getBookingId(a) || 0)
            );

            break;

        case "oldest":

            bookings.sort((a, b) =>
                Number(getBookingId(a) || 0) -
                Number(getBookingId(b) || 0)
            );

            break;

        case "nameAsc":

            bookings.sort((a, b) =>
                (a.passengerName || "").localeCompare(
                    b.passengerName || ""
                )
            );

            break;

        case "nameDesc":

            bookings.sort((a, b) =>
                (b.passengerName || "").localeCompare(
                    a.passengerName || ""
                )
            );

            break;

        case "dateAsc":

            bookings.sort((a, b) =>
                (a.travelDate || "").localeCompare(
                    b.travelDate || ""
                )
            );

            break;

        case "dateDesc":

            bookings.sort((a, b) =>
                (b.travelDate || "").localeCompare(
                    a.travelDate || ""
                )
            );

            break;

        case "fareAsc":

            bookings.sort((a, b) =>
                Number(a.ticketFare) - Number(b.ticketFare)
            );

            break;

        case "fareDesc":

            bookings.sort((a, b) =>
                Number(b.ticketFare) - Number(a.ticketFare)
            );

            break;

        case "busAsc":

            bookings.sort((a, b) =>
                (a.busNumber || "").localeCompare(
                    b.busNumber || ""
                )
            );

            break;

    }

    renderBookings(bookings);

}

// ==========================================
// RESET FILTERS
// ==========================================

function resetFilters() {

    currentSearch = "";

    activeFilters = {
        busType: "",
        travelDate: "",
        source: "",
        destination: ""
    };

    setInputValue("bookingSearch", "");

    setInputValue("filterBusType", "");

    setInputValue("filterTravelDate", "");

    setInputValue("filterSource", "");

    setInputValue("filterDestination", "");

    applyFiltersAndSort();

}

// ==========================================
// CSV EXPORT
// ==========================================

function exportBookingsCSV() {

    if (!allBookingsCache.length) {

        showMessage("No bookings available for export.", "error");

        return;

    }

    const headers = [

        "Booking ID",
        "Passenger",
        "Gender",
        "Bus Number",
        "Bus Type",
        "Source",
        "Destination",
        "Travel Date",
        "Seat Number",
        "Fare",
        "Status"

    ];

    const rows = allBookingsCache.map(booking => [

        getBookingCode(booking) || getBookingId(booking),

        booking.passengerName,

        booking.gender || "",

        booking.busNumber,

        booking.busType,

        booking.source,

        booking.destination,

        booking.travelDate,

        booking.seatNumber,

        booking.ticketFare,

        booking.status

    ]);

    const csv = [headers, ...rows]

        .map(row =>
            row.map(value =>
                `"${String(value ?? "").replace(/"/g, '""')}"`
            ).join(",")
        )

        .join("\n");

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "BusGo_Bookings.csv";

    link.click();

    URL.revokeObjectURL(url);

    showMessage("CSV exported successfully!", "success");

}

// ==========================================
// INITIALIZE ALL EVENT LISTENERS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // POPULATE DISTRICTS
    populateDistricts();

    // POPULATE BUS NUMBERS
    populateBusNumbers();

    // CLEAR ANY DEFAULT GENDER SELECTION
    clearGenderSelection();

    // PASSENGER NAME VALIDATION
    setupPassengerNameValidation();

    // BOOKING FORM
    const form = document.getElementById("busBookingForm");

    if (form) {
        form.addEventListener("submit", saveBooking);
    }

    // SOURCE AND DESTINATION VALIDATION
    document.getElementById("source")?.addEventListener(
        "change",
        validateDistricts
    );

    document.getElementById("destination")?.addEventListener(
        "change",
        validateDistricts
    );

    // SEAT LOADING
    const busNumber = document.getElementById("busNumber");

    const travelDate = document.getElementById("travelDate");

    const busType = document.getElementById("busType");

    if (busNumber) {
        busNumber.addEventListener("change", loadAvailableSeats);
    }

    if (travelDate) {
        travelDate.addEventListener("change", loadAvailableSeats);
    }

    if (busType) {
        busType.addEventListener("change", calculateFare);
    }

    // SEARCH
    const search = document.getElementById("bookingSearch");

    if (search) {

        search.addEventListener("input", event => {

            currentSearch = event.target.value;

            applyFiltersAndSort();

        });

    }

    // BUS TYPE FILTER
    const filterBusType = document.getElementById("filterBusType");

    if (filterBusType) {

        filterBusType.addEventListener("change", event => {

            activeFilters.busType = event.target.value;

            applyFiltersAndSort();

        });

    }

    // DATE FILTER
    const filterTravelDate = document.getElementById("filterTravelDate");

    if (filterTravelDate) {

        filterTravelDate.addEventListener("change", event => {

            activeFilters.travelDate = event.target.value;

            applyFiltersAndSort();

        });

    }

    // SOURCE FILTER
    const filterSource = document.getElementById("filterSource");

    if (filterSource) {

        filterSource.addEventListener("input", event => {

            activeFilters.source = event.target.value;

            applyFiltersAndSort();

        });

    }

    // DESTINATION FILTER
    const filterDestination = document.getElementById("filterDestination");

    if (filterDestination) {

        filterDestination.addEventListener("input", event => {

            activeFilters.destination = event.target.value;

            applyFiltersAndSort();

        });

    }

    // SORT
    const bookingSort = document.getElementById("bookingSort");

    if (bookingSort) {
        bookingSort.addEventListener("change", applyFiltersAndSort);
    }

    // RESET FILTERS
    const resetButton = document.getElementById("resetFiltersBtn");

    if (resetButton) {
        resetButton.addEventListener("click", resetFilters);
    }

    // EXPORT CSV
    const exportButton = document.getElementById("exportCSVBtn");

    if (exportButton) {
        exportButton.addEventListener("click", exportBookingsCSV);
    }

    // INITIAL DASHBOARD LOAD
    loadDashboard();

    loadAllBookings();

});
