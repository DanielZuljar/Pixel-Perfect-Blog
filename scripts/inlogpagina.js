document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('checkButton');
    const errorMessage = document.getElementById('errorMessage');

    // De hash van de correcte code (7137)
    const correctHash = CryptoJS.SHA256("7137").toString(CryptoJS.enc.Hex);

    button.addEventListener('click', (event) => {
        event.preventDefault(); // Voorkomt een paginareload

        // Lees de invoerwaarde
        const input = document.getElementById('code').value;

        // Hash de invoerwaarde
        const hashedValue = CryptoJS.SHA256(input).toString(CryptoJS.enc.Hex);

        // Controleer of de hash overeenkomt met de correcte hash
        if (hashedValue === correctHash) {
            // Stuur de gebruiker door naar homepage.html
            window.location.href = "homepage.html";
        } else {
            // Toon een foutmelding
            errorMessage.style.display = "block";
        }
    });
});
