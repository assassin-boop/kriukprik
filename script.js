
// Dessert category filters
const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        cards.forEach(card => {
            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === category
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});


// Add to order interaction
const addButtons = document.querySelectorAll(".add-btn");
const toast = document.getElementById("toast");

let toastTimer;

addButtons.forEach(button => {
    button.addEventListener("click", () => {

        const dessertName = button.dataset.name;

        toast.textContent =
            dessertName + " added to your order! ♡";

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);

    });
});
