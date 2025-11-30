async function verifyOtp() {
    const email = document.getElementById("email").value;
    const otp = document.getElementById("otp").value;

    try {
        const response = await fetch("http://localhost:3000/verify-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp })
        });

        const result = await response.json();

        document.getElementById("otpMessage").innerText = result.message;

        if (response.ok) {
            // Redirect to upload page
            setTimeout(() => {
                window.location.href = "upload.html";
            }, 1000);
        }

    } catch (error) {
        console.error(error);
        document.getElementById("otpMessage").innerText = "Error connecting to server";
    }
}
