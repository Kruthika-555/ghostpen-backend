async function registerUser() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("password").value;

    const userData = { name, email, phone, password };

    try {
        const response = await fetch("http://localhost:3000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });

        const result = await response.json();

        document.getElementById("responseMessage").innerText =
            "Message: " + result.message + "\nOTP: " + result.otp;

        alert("Message: " + result.message + "\nOTP: " + result.otp);

        // Redirect to OTP page
        setTimeout(() => {
            window.location.href = "otp.html";
        }, 1000);

    } catch (error) {
        console.error(error);
        document.getElementById("responseMessage").innerText = "Error connecting to server";
    }
}
