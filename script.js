/* =========================================
   GALLERY IMAGE POPUP
   ========================================= */

const galleryItems = document.querySelectorAll(".gallery-item img");

if (galleryItems.length > 0) {

    const lightbox = document.createElement("div");
    lightbox.className = "gallery-lightbox";

    lightbox.innerHTML = `
        <span class="gallery-close">&times;</span>
        <img src="" alt="Gallery Image">
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector(".gallery-close");

    galleryItems.forEach(function(image) {

        image.addEventListener("click", function() {

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightbox.classList.add("active");

        });

    });

    closeButton.addEventListener("click", function() {
        lightbox.classList.remove("active");
    });

    lightbox.addEventListener("click", function(event) {

        if (event.target === lightbox) {
            lightbox.classList.remove("active");
        }

    });

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            lightbox.classList.remove("active");
        }

    });

}
// ================================
// BOOKING FORM
// ================================

const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = bookingForm.querySelector('input[type="text"]');
        const phoneInput = bookingForm.querySelector('input[type="tel"]');
        const serviceInput = bookingForm.querySelector("select");
        const dateInput = bookingForm.querySelector('input[type="date"]');

        const name = nameInput ? nameInput.value.trim() : "";
        const phone = phoneInput ? phoneInput.value.trim() : "";
        const service = serviceInput ? serviceInput.value : "";
        const date = dateInput ? dateInput.value : "";

        // Check required fields
        if (!name || !phone || !service || !date) {
            alert("Please fill in all the required details.");
            return;
        }

        // Find success popup
        const successPopup = document.getElementById("bookingSuccess");
        const successName = document.getElementById("successName");

        // If popup is missing, show a simple confirmation
        if (!successPopup || !successName) {
            alert("Thank you, " + name + "! Your appointment request has been received.");
            bookingForm.reset();
            return;
        }

        // Show custom popup
        successName.textContent = name;
        successPopup.classList.add("show");

        // Clear form
        bookingForm.reset();

        // Close buttons
        const successClose = document.getElementById("successClose");
        const successDone = document.getElementById("successDone");

        function closeSuccessPopup() {
            successPopup.classList.remove("show");
        }

        if (successClose) {
            successClose.onclick = closeSuccessPopup;
        }

        if (successDone) {
            successDone.onclick = closeSuccessPopup;
        }

        successPopup.onclick = function (event) {
            if (event.target === successPopup) {
                closeSuccessPopup();
            }
        };
    });
}