const menuButton = document.querySelector(".menu-button");
const links = document.querySelector(".links");

menuButton.addEventListener("click", function () {
    links.classList.toggle("open");
});

const filterButtons = document.querySelectorAll(".filter-button");
const categories = document.querySelectorAll(".menu-category");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const filter = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        categories.forEach(function (category) {
            if (filter === "all" || category.id === filter) {
                category.hidden = false;
            } else {
                category.hidden = true;
            }
        });
    });
});

const bookingForm = document.querySelector(".booking-form");
const confirmation = document.querySelector("#booking-confirmation");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();
        confirmation.hidden = false;
        bookingForm.reset();
    });
}