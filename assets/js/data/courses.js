// courses-filters.js
// Βασικό client-side φιλτράρισμα μαθημάτων

(function () {

        // Βοηθητική: κανονικοποίηση κειμένου για αναζήτηση
    function normalizeText(text) {
        if (!text) return '';
        return text
            .toLowerCase()
            .normalize('NFD')                  // διαχωρίζει γράμμα + τόνο
            .replace(/[\u0300-\u036f]/g, ''); // αφαιρεί τους τόνους
    }

    // 1. Επιλογή DOM στοιχείων
    const filtersForm = document.getElementById('course-filters-form');
    if (!filtersForm) return; // αν δεν είμαστε στη σελίδα courses

    const selectCategory = document.getElementById('filter-category');
    const selectLevel = document.getElementById('filter-level');
    const selectFormat = document.getElementById('filter-format');
    const selectDuration = document.getElementById('filter-duration');
    const selectLanguage = document.getElementById('filter-language');
    const inputSearch = document.getElementById('filter-search');

    const courseCards = Array.from(document.querySelectorAll('.course-card'));

    // 2. Διαβάζει τις τρέχουσες επιλογές του χρήστη
    function getFilterValues() {
        return {
            category: selectCategory.value,
            level: selectLevel.value,
            format: selectFormat.value,
            duration: selectDuration.value,
            language: selectLanguage.value,
            search: normalizeText(inputSearch.value.trim())

        };
    }

    // 3. Βοηθητική: αντιστοίχιση duration value -> έλεγχος εβδομάδων
    function matchesDurationFilter(card, durationFilter) {
        if (!durationFilter) return true;

        const weeksAttr = card.dataset.durationWeeks;
        if (!weeksAttr) return true;

        const weeks = parseInt(weeksAttr, 10);
        if (Number.isNaN(weeks)) return true;

        if (durationFilter === 'short') {
            return weeks <= 4;
        } else if (durationFilter === 'medium') {
            return weeks >= 5 && weeks <= 8;
        } else if (durationFilter === 'long') {
            return weeks >= 9;
        }
        return true;
    }

    // 4. Ελέγχει αν ένα course ταιριάζει στα φίλτρα
    function courseMatchesFilters(card, filters) {
        const {
            category,
            level,
            format,
            duration,
            language,
            search
        } = filters;

        const data = card.dataset;

        if (category && data.category !== category) return false;
        if (level && data.level !== level) return false;
        if (format && data.format !== format) return false;
        if (language && data.language !== language) return false;
        if (!matchesDurationFilter(card, duration)) return false;

        if (search) {
            const text = normalizeText(card.textContent);
            if (!text.includes(search)) return false;
        }


        return true;
    }

    // 5. Εφαρμόζει τα φίλτρα στα cards
    function applyFilters() {
        const filters = getFilterValues();

        courseCards.forEach(card => {
            const matches = courseMatchesFilters(card, filters);
            card.style.display = matches ? '' : 'none';
        });
    }

    // 6. Σύνδεση events
    function initFilters() {
        // Όταν αλλάζει κάποιο select
        [selectCategory, selectLevel, selectFormat,
         selectDuration, selectLanguage].forEach(select => {
            if (select) {
                select.addEventListener('change', applyFilters);
            }
        });

        // Αναζήτηση με μικρή καθυστέρηση (debounce-light)
        let searchTimeout;
        inputSearch.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(applyFilters, 200);
        });

        // Αποφυγή submit φόρμας
        filtersForm.addEventListener('submit', (e) => {
            e.preventDefault();
        });

        // αρχική εφαρμογή (χωρίς φίλτρο εμφανίζονται όλα)
        applyFilters();
    }

    initFilters();
})();
