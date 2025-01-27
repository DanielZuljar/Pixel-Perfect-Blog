document.addEventListener('DOMContentLoaded', () => {
    var items = document.querySelectorAll('.tijdlijn li');
    let lastScrollTop = 0; // Houd de laatste scrollpositie bij

    // Functie om te controleren of een element in beeld is
    function element_in_view(element) {
        if (!element) return false;
        var rect = element.getBoundingClientRect();
        return (
            rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom > 0
        );
    }

    // Functie om de in-view klasse dynamisch toe te voegen of te verwijderen
    function call_back() {
        if (items.length === 0) return; // Als er geen items zijn, stoppen

        let currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Controleer of de gebruiker naar beneden scrolt
        if (currentScrollTop > lastScrollTop) {
            for (var i = 0; i < items.length; i++) {
                if (element_in_view(items[i])) {
                    items[i].classList.add("in-view"); // Voeg klasse toe als in beeld
                }
            }
        } else {
            // Verwijder de klasse als je naar boven scrolt
            for (var i = 0; i < items.length; i++) {
                if (!element_in_view(items[i])) {
                    items[i].classList.remove("in-view"); // Verwijder klasse als uit beeld
                }
            }
        }

        // Update de laatste scrollpositie
        lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop; // Voorkomt negatieve waarden
    }

    // Debounce-functie om de prestaties te verbeteren
    function debounce(func, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    // Event listeners voor scroll, resize en initialisatie
    window.addEventListener('scroll', debounce(call_back, 100)); // Scrollen
    window.addEventListener('resize', call_back); // Aanpassing van venster
    window.addEventListener('load', call_back); // Pagina geladen

    // Eerste check bij het laden van de pagina
    call_back();
});
