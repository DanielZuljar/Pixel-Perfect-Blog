document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('checkButton');
    const hashedCodeElement = document.getElementById('hashedCode');

    button.addEventListener('click', (event) => {
        event.preventDefault(); // Voorkomt een paginareload

        // Lees de invoerwaarde
        const input = document.getElementById('code').value;

        // Hash de invoerwaarde
        const hashedValue = CryptoJS.SHA256(input).toString(CryptoJS.enc.Hex);

        // Toon de hash op de pagina
        hashedCodeElement.textContent = hashedValue;

        // Log de hash naar de console (optioneel)
        console.log(hashedValue);
    });
});
