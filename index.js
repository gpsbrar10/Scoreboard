let homeScore = 0
let homeStoreEl = document.getElementById("home-score")

// --- GUEST TEAM ---
let guestScore = 0
// Grab the guest element by its ID (from your HTML screenshot)
let guestStoreEl = document.getElementById("guest-score")

function add1Home() {
    homeScore = homeScore + 1 // The math is done!
    // Step 2: Push that math to the screen
    homeStoreEl.textContent = homeScore
}

// Function for the +2 button
function add2Home() {
    homeScore = homeScore + 2
    homeStoreEl.textContent = homeScore
}

// Function for the +3 button
function add3Home() {
    homeScore = homeScore + 3
    homeStoreEl.textContent = homeScore
}

function add1Guest() {
    guestScore = guestScore + 1 // The math is done!
    // Step 2: Push that math to the screen
    guestStoreEl.textContent = guestScore
}

// Function for the +2 button
function add2Guest() {
    guestScore = guestScore + 2 // The math is done!
    // Step 2: Push that math to the screen
    guestStoreEl.textContent = guestScore
}

// Function for the +3 button
function add3Guest() {
    guestScore = guestScore + 3 // The math is done!
    // Step 2: Push that math to the screen
    guestStoreEl.textContent = guestScore
}