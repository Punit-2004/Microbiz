document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
    .then(response => {
        if (!response.ok) throw new Error("Invalid credentials");
        return response.json();
    })
    .then(data => {
        // Save vendor info to localStorage
        localStorage.setItem('vendorId', data.id);
        localStorage.setItem('vendorName', data.name);
        localStorage.setItem('vendorEmail', data.email);
        window.location.href = "/dashboard.html";
    })
    .catch(error => {
        alert("Invalid email or password. Please try again.");
        console.error(error);
    });
});

// Initialize 3D Background
document.addEventListener('DOMContentLoaded', () => {
    if (typeof VANTA !== 'undefined') {
        VANTA.NET({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x00d2ff,
            backgroundColor: 0x0f172a,
            points: 15.00,
            maxDistance: 22.00,
            spacing: 18.00
        });
    }
});