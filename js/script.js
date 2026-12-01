
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // HORIZONTAL DESTINATION CAROUSEL
    // =====================================

    const carousel = document.querySelector(".main");

    if (carousel) {

        // Trackpad and mouse wheel scrolling
        carousel.addEventListener("wheel", function (event) {

            // Convert vertical mouse wheel movement
            // into horizontal carousel movement.
            if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
                event.preventDefault();
                carousel.scrollLeft += event.deltaY;
            }

        }, { passive: false });


        // Mouse dragging
        let isDragging = false;
        let startX = 0;
        let startingScroll = 0;

        carousel.addEventListener("pointerdown", function (event) {

            if (event.pointerType !== "mouse") return;
            if (event.target.closest("button")) return;

            isDragging = true;
            startX = event.clientX;
            startingScroll = carousel.scrollLeft;

            carousel.style.cursor = "grabbing";

        });

        carousel.addEventListener("pointermove", function (event) {

            if (!isDragging) return;

            const distance = event.clientX - startX;

            carousel.scrollLeft = startingScroll - distance;

        });

        function stopDragging() {
            isDragging = false;
            carousel.style.cursor = "grab";
        }

        carousel.addEventListener("pointerup", stopDragging);
        carousel.addEventListener("pointercancel", stopDragging);
        carousel.addEventListener("pointerleave", stopDragging);
    }


    // =====================================
    // TICKET POPUP ELEMENTS
    // =====================================

    const ticketModal = document.getElementById("ticketModal");
    const closeTicket = document.getElementById("closeTicket");

    const selectedVenue = document.getElementById("selectedVenue");
    const selectedCity = document.getElementById("selectedCity");

    const reservationScreen = document.getElementById("reservationScreen");
    const paymentScreen = document.getElementById("paymentScreen");
    const paymentSuccess = document.getElementById("paymentSuccess");

    const purchaseButton = document.getElementById("purchaseTicket");
    const paymentForm = document.getElementById("paymentForm");
    const finishCheckout = document.getElementById("finishCheckout");


    // =====================================
    // RESET CHECKOUT
    // =====================================

    function resetCheckout() {

        if (reservationScreen) {
            reservationScreen.style.display = "flex";
        }

        if (paymentScreen) {
            paymentScreen.classList.remove("active");
        }

        if (paymentSuccess) {
            paymentSuccess.classList.remove("active");
        }

        if (paymentForm) {
            paymentForm.reset();
        }

        const seatNumber = document.getElementById("seatNumber");

        if (seatNumber) {
            seatNumber.value = "";
        }
    }


    // =====================================
    // OPEN TICKET POPUP
    // =====================================

    document.addEventListener("click", function (event) {

        const button = event.target.closest(".buy-ticket");

        if (!button || !ticketModal) return;

        event.preventDefault();
        event.stopPropagation();

        const card = button.closest(".photoBox");

        if (!card) return;

        const venueName = card.querySelector("h2");
        const cityName = card.querySelector(".venue-info p");

        if (selectedVenue && venueName) {
            selectedVenue.textContent = venueName.textContent;
        }

        if (selectedCity && cityName) {
            selectedCity.textContent = cityName.textContent;
        }

        resetCheckout();

        ticketModal.classList.add("active");
    });


    // =====================================
    // CONTINUE TO PURCHASE
    // =====================================

    if (purchaseButton) {

        purchaseButton.addEventListener("click", function () {

            const quantity = document.getElementById("ticketQuantity");
            const seatNumber = document.getElementById("seatNumber");

            if (!quantity || !quantity.value) {
                alert("Please select your ticket quantity.");
                return;
            }

            if (!seatNumber || !seatNumber.value.trim()) {
                alert("Please enter your seat number.");
                return;
            }

            const paymentVenue = document.getElementById("paymentVenue");
            const paymentCity = document.getElementById("paymentCity");
            const paymentQuantity = document.getElementById("paymentQuantity");

            if (paymentVenue) {
                paymentVenue.textContent = selectedVenue.textContent;
            }

            if (paymentCity) {
                paymentCity.textContent = selectedCity.textContent;
            }

            if (paymentQuantity) {
                paymentQuantity.textContent =
                    "QUANTITY: " + quantity.value;
            }

            reservationScreen.style.display = "none";
            paymentScreen.classList.add("active");
        });
    }


    // =====================================
    // SUBMIT PAYMENT
    // =====================================

    if (paymentForm) {

        paymentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            paymentScreen.classList.remove("active");
            paymentSuccess.classList.add("active");

        });
    }


    // =====================================
    // CLOSE POPUP
    // =====================================

    function closePopup() {

        if (!ticketModal) return;

        ticketModal.classList.remove("active");
        resetCheckout();
    }

    if (closeTicket) {
        closeTicket.addEventListener("click", closePopup);
    }

    if (ticketModal) {

        ticketModal.addEventListener("click", function (event) {

            if (event.target === ticketModal) {
                closePopup();
            }

        });
    }


    // Close popup with Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closePopup();
        }

    });


    // =====================================
    // FINISH CHECKOUT
    // =====================================

    if (finishCheckout) {

        finishCheckout.addEventListener("click", function () {
            closePopup();
        });
    }


// SHORT FILM MESSAGE FORM

const messageForm = document.querySelector(".shortfilm-page form");
const messageModal = document.getElementById("messageModal");
const closeMessage = document.getElementById("closeMessage");
const messageDone = document.getElementById("messageDone");

if (messageForm && messageModal) {

    messageForm.addEventListener("submit", function (event) {

        event.preventDefault();

        messageModal.classList.add("active");

        messageForm.reset();

    });

}

function closeMessagePopup() {
    if (messageModal) {
        messageModal.classList.remove("active");
    }
}

if (closeMessage) {
    closeMessage.addEventListener("click", closeMessagePopup);
}

if (messageDone) {
    messageDone.addEventListener("click", closeMessagePopup);
}

if (messageModal) {
    messageModal.addEventListener("click", function (event) {

        if (event.target === messageModal) {
            closeMessagePopup();
        }

    });
}


});


