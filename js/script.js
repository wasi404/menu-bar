
function updateDateTime() {
    const now = new Date();

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    const date = now.toLocaleDateString('en-US', options);
    const time = now.toLocaleTimeString('en-US');

    document.getElementById("datetime").innerHTML =
        `${date} | ${time}`;
}

// Run immediately
updateDateTime();

// Update every second
setInterval(updateDateTime, 1000);
