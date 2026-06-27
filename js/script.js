const themeButton = document.getElementById("theme-toggle");

if (themeButton) {

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-theme");

    });

}

const searchInput = document.getElementById("room-search");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".room-card");

        cards.forEach(function(card) {

            const title = card.querySelector("h2")
                              .textContent
                              .toLowerCase();

            if (title.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}
const slider = document.getElementById("slider-image");

if (slider) {

    const images = [
        "images/gallery1.jpg",
        "images/gallery2.jpg",
        "images/gallery3.jpg"
    ];

    let index = 0;

    setInterval(function() {

        index++;

        if (index >= images.length) {
            index = 0;
        }

        slider.src = images[index];

    }, 3000);

}
const scrollButton = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        scrollButton.style.display = "block";

    } else {

        scrollButton.style.display = "none";

    }

});

scrollButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach(function(element) {

    observer.observe(element);

});
const bookingForm = document.getElementById("booking-form");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("success-message").textContent =
            "Спасибо! Ваша заявка отправлена.";

        bookingForm.reset();

    });

}