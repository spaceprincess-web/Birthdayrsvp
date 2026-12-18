
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("rsvpForm");
    const formMessage = document.getElementById("formMessage");

    const formTypeOptions =
        document.querySelectorAll('input[name="Form Completed By"]');

    const parentFields =
        document.getElementById("parentFields");

    const guestFields =
        document.getElementById("guestFields");

    const attendanceOptions =
        document.querySelectorAll('input[name="Attendance"]');

    const attendingFields =
        document.getElementById("attendingFields");

    const contributionOptions =
        document.querySelectorAll('input[name="Can Contribute"]');

    const contributionFields =
        document.getElementById("contributionFields");


    // Enable only the selected form type
    function updateFormType() {

        const selected = document.querySelector(
            'input[name="Form Completed By"]:checked'
        );

        const type = selected ? selected.value : "";

        parentFields.hidden = type !== "Parent / Guardian";
        parentFields.disabled = type !== "Parent / Guardian";

        guestFields.hidden = type !== "Child / Guest";
        guestFields.disabled = type !== "Child / Guest";

    }


    // Show questions when the guest is attending
    function updateAttendance() {

        const selected = document.querySelector(
            'input[name="Attendance"]:checked'
        );

        const attending = selected?.value === "Yes";

        attendingFields.hidden = !attending;
        attendingFields.disabled = !attending;

        if (!attending) {
            contributionFields.hidden = true;
            contributionFields.disabled = true;

            contributionOptions.forEach(option => {
                option.checked = false;
            });
        }

    }


    // Show snack details when contribution is YES
    function updateContribution() {

        const selected = document.querySelector(
            'input[name="Can Contribute"]:checked'
        );

        const canContribute = selected?.value === "Yes";

        contributionFields.hidden = !canContribute;
        contributionFields.disabled = !canContribute;

    }


    formTypeOptions.forEach(option => {
        option.addEventListener("change", updateFormType);
    });

    attendanceOptions.forEach(option => {
        option.addEventListener("change", updateAttendance);
    });

    contributionOptions.forEach(option => {
        option.addEventListener("change", updateContribution);
    });


    // Initial form setup
    updateFormType();
    updateAttendance();
    updateContribution();


    // Submission message
    form.addEventListener("submit", () => {
        formMessage.textContent =
            "Sending your RSVP... Thank you!";
    });


    console.log("Pool party invitation loaded successfully!");

});
