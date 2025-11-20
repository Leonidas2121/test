document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;

    switch (page) {
        case "home":
            // εδώ αργότερα: φόρτωση προτεινόμενων μαθημάτων/βιβλίων
            break;
        case "courses":
            // φόρτωση & φιλτράρισμα μαθημάτων
            break;
        case "books":
            // φόρτωση βιβλίων
            break;
        case "register":
            // αρχικοποίηση validation φόρμας εγγραφής
            break;
        default:
            break;
    }
});
