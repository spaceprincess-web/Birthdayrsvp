
document.addEventListener("DOMContentLoaded", () => {

    // FORM ELEMENTS
    const form = document.getElementById("rsvpForm");
    const formMessage = document.getElementById("formMessage");

    // FORM TYPE
    const formTypeOptions =
        document.querySelectorAll('input[name="Form Completed By"]');

    const parentFields =
        document.getElementById("parentFields");

    const guestFields =
        document.getElementById("guestFields");

    const guestEmergencyFields =
        document.getElementById("guestEmergencyFields");

    const parentEmergencyNote =
        document.getElementById("parentEmergencyNote");


    // ATTENDANCE
    const attendanceOptions =
        document.querySelectorAll('input[name="Attendance"]');

    const attendingFields =
        document.getElementById("attendingFields");


    // CONTRIBUTION
    const contributionOptions =
        document.querySelectorAll('input[name="Can Contribute"]');

    const contributionFields =
        document.getElementById("contributionFields");


    // ARRIVAL
    const arrivalMethod =
        document.getElementById("arrivalMethod");

    const arrivalOtherFields =
        document.getElementById("arrivalOtherFields");


    // DEPARTURE
    const departureMethod =
        document.getElementById("departureMethod");

    const departureOtherFields =
        document.getElementById("departureOtherFields");


    // ENABLE ONLY THE SELECTED FORM TYPE
    function updateFormType() {

        const selected = document.querySelector(
            'input[name="Form Completed By"]:checked'
        );

        const type = selected ? selected.value : "";

        const isParent = type === "Parent / Guardian";
        const isGuest = type === "Child / Guest";

        parentFields.hidden = !isParent;
        parentFields.disabled = !isParent;

        guestFields.hidden = !isGuest;
        guestFields.disabled = !isGuest;

        // Guests must provide a separate emergency contact.
        guestEmergencyFields.hidden = !isGuest;
        guestEmergencyFields.disabled = !isGuest;

        // Parent details are already available.
        parentEmergencyNote.hidden = !isParent;

    }


    // SHOW QUESTIONS WHEN THE GUEST IS ATTENDING
    function updateAttendance() {

        const selected = document.querySelector(
            'input[name="Attendance"]:checked'
        );

        const attending = selected?.value === "Yes";

        attendingFields.hidden = !attending;
        attendingFields.disabled = !attending;

        if (!attending) {

            // Hide and disable conditional sections.
            contributionFields.hidden = true;
            contributionFields.disabled = true;

            arrivalOtherFields.hidden = true;
            arrivalOtherFields.disabled = true;

            departureOtherFields.hidden = true;
            departureOtherFields.disabled = true;

            // Reset conditional answers.
            contributionOptions.forEach(option => {
                option.checked = false;
            });

            arrivalMethod.value = "";
            departureMethod.value = "";

            // Clear conditional contact details.
            clearFields(arrivalOtherFields);
            clearFields(departureOtherFields);

        }

    }


    // CLEAR INPUTS INSIDE A HIDDEN SECTION
    function clearFields(section) {

        section.querySelectorAll("input, textarea, select")
            .forEach(field => {
                field.value = "";
            });

    }


    // SHOW SNACK DETAILS WHEN CONTRIBUTION IS YES
    function updateContribution() {

        const selected = document.querySelector(
            'input[name="Can Contribute"]:checked'
        );

        const canContribute = selected?.value === "Yes";

        contributionFields.hidden = !canContribute;
        contributionFields.disabled = !canContribute;

        if (!canContribute) {
            clearFields(contributionFields);
        }

    }


    // SHOW ARRIVAL CONTACT DETAILS WHEN NEEDED
    function updateArrival() {

        const needsArrivalContact =
            arrivalMethod.value !== "" &&
            arrivalMethod.value !== "Parent / Guardian drop-off";

        arrivalOtherFields.hidden = !needsArrivalContact;
        arrivalOtherFields.disabled = !needsArrivalContact;

        if (!needsArrivalContact) {
            clearFields(arrivalOtherFields);
        }

    }


    // SHOW COLLECTION DETAILS WHEN NEEDED
    function updateDeparture() {

        const needsCollector =
            departureMethod.value !== "" &&
            departureMethod.value !== "Parent / Guardian pick-up";

        departureOtherFields.hidden = !needsCollector;
        departureOtherFields.disabled = !needsCollector;

        if (!needsCollector) {
            clearFields(departureOtherFields);
        }

    }


    // EVENT LISTENERS

    formTypeOptions.forEach(option => {
        option.addEventListener("change", updateFormType);
    });

    attendanceOptions.forEach(option => {
        option.addEventListener("change", updateAttendance);
    });

    contributionOptions.forEach(option => {
        option.addEventListener("change", updateContribution);
    });

    arrivalMethod.addEventListener("change", updateArrival);

    departureMethod.addEventListener("change", updateDeparture);


    // INITIAL FORM SETUP

    updateFormType();
    updateAttendance();
    updateContribution();
    updateArrival();
    updateDeparture();


    // SUBMISSION MESSAGE

    form.addEventListener("submit", () => {

        formMessage.textContent =
            "Sending your RSVP... Thank you!";

    });


    console.log("Pool party invitation loaded successfully!");

});
