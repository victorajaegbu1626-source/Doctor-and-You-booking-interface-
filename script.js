document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("appointmentForm");
    const recordsBody = document.getElementById("recordsBody");

    // Load saved bookings from localStorage
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Render bookings to table
    function renderBookings() {

        recordsBody.innerHTML = "";

        bookings.forEach((b) => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${b.name}</td>
                <td>${b.doctor}</td>
                <td>${b.date}</td>
                <td>${b.time}</td>
                <td>${b.purpose}</td>
            `;

            recordsBody.appendChild(row);
        });
    }

    // Initial render
    renderBookings();

    // Form submit
    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const doctor = document.getElementById("doctor").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const purpose = document.getElementById("purpose").value.trim();

        // Validation
        if (!name || !email || !phone || !doctor || !date || !time || !purpose) {
            alert("Please fill in all fields.");
            return;
        }

        // Create booking object
        const newBooking = {
            name,
            email,
            phone,
            doctor,
            date,
            time,
            purpose
        };

        // Save to array
        bookings.push(newBooking);

        // Save to localStorage
        localStorage.setItem("bookings", JSON.stringify(bookings));

        // Re-render table
        renderBookings();

        // Success message
        alert("Appointment booked successfully!");

        // Reset form
        form.reset();
    });

});