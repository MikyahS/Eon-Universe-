document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // TICKET VENUE CAROUSEL
    // =====================================

    const carousel = document.querySelector(".main");

    if (carousel) {

        // Mouse wheel scrolling
        carousel.addEventListener("wheel", function (event) {

            // Only convert vertical wheel movement
            // when the carousel can still scroll
            if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
                return;
            }

            const maxScroll =
                carousel.scrollWidth - carousel.clientWidth;

            const canScrollRight =
                carousel.scrollLeft < maxScroll - 1;

            const canScrollLeft =
                carousel.scrollLeft > 1;

            if (event.deltaY > 0 && canScrollRight) {

                event.preventDefault();
                carousel.scrollLeft += event.deltaY;

            } else if (event.deltaY < 0 && canScrollLeft) {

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
    // TICKET PURCHASE POPUP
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


    // Reset checkout when opening or closing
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


    // Open ticket popup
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
    // CONTINUE TO PAYMENT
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

            if (paymentVenue && selectedVenue) {
                paymentVenue.textContent = selectedVenue.textContent;
            }

            if (paymentCity && selectedCity) {
                paymentCity.textContent = selectedCity.textContent;
            }

            if (paymentQuantity) {
                paymentQuantity.textContent =
                    "QUANTITY: " + quantity.value;
            }

            if (reservationScreen) {
                reservationScreen.style.display = "none";
            }

            if (paymentScreen) {
                paymentScreen.classList.add("active");
            }

        });

    }


    // =====================================
    // PAYMENT FORM
    // =====================================

    if (paymentForm) {

        paymentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (paymentScreen) {
                paymentScreen.classList.remove("active");
            }

            if (paymentSuccess) {
                paymentSuccess.classList.add("active");
            }

        });

    }


    // =====================================
    // CLOSE TICKET POPUP
    // =====================================

    function closePopup() {

        if (!ticketModal) return;

        ticketModal.classList.remove("active");

        resetCheckout();

    }


    if (closeTicket) {
        closeTicket.addEventListener("click", closePopup);
    }


    // Click outside popup to close
    if (ticketModal) {

        ticketModal.addEventListener("click", function (event) {

            if (event.target === ticketModal) {
                closePopup();
            }

        });

    }


    // =====================================
    // FINISH CHECKOUT
    // =====================================

    if (finishCheckout) {

        finishCheckout.addEventListener("click", function () {

            closePopup();

        });

    }


    // =====================================
    // SHORT FILM ARTIST FORMS
    // =====================================

    const artistForms =
        document.querySelectorAll(".shortfilm-page .artist-form");

    const messageModal = document.getElementById("messageModal");
    const closeMessage = document.getElementById("closeMessage");
    const messageDone = document.getElementById("messageDone");


    artistForms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            if (messageModal) {
                messageModal.classList.add("active");
            }

            form.reset();

        });

    });


    // =====================================
    // CLOSE MESSAGE POPUP
    // =====================================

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


    // =====================================
    // ESCAPE KEY CLOSES POPUPS
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closePopup();
            closeMessagePopup();

        }

    });

});




