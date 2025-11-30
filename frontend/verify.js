async function verifyOtp() {
    const otp = document.getElementById("otpInput").value;
    const email = localStorage.getItem("registeredEmail");

    if (!otp) {
        alert("Please enter OTP");
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/verify-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp })
        });

        const result = await response.json();
        document.getElementById("otpMessage").innerText = result.message;

        if (response.ok) {
            // OTP correct → go to image upload page
            setTimeout(() => {
                window.location.href = "upload.html";
            }, 2000);
        }

    } catch (error) {
        console.error(error);
        document.getElementById("otpMessage").innerText =
            "Error connecting to server";
    }
}
