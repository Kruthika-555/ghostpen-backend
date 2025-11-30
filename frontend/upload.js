async function extractText() {
    const fileInput = document.getElementById("imageInput");
    const output = document.getElementById("output");

    if (!fileInput.files.length) {
        alert("Please select an image first!");
        return;
    }

    const formData = new FormData();
    formData.append("image", fileInput.files[0]);

    try {
        const response = await fetch("http://localhost:3000/extract-text", {
            method: "POST",
            body: formData
        });
        const result = await response.json();
        output.textContent = result.text;
    } catch (err) {
        console.error(err);
        alert("Error extracting text");
    }
}
