/* js/forms-chat.js - Booking rules and Regex form validation */

function today() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');
    return now.getFullYear() + '-' + month + '-' + day;
}

function updatePets() {
    var service = byId('booking-service');
    var bookingForm = byId('booking-form');
    if (!service || !bookingForm) return;
    var pets = bookingForm.querySelectorAll('select')[1];
    if (!pets) return;
    pets.options[1].disabled = service.value === 'Pet Grooming Session';
    if (pets.options[1].disabled && pets.value === 'Cat') {
        pets.value = 'Dog';
    }
}

function invalid(field, message) {
    alert(message);
    field.focus();
    return false;
}

function validate(form) {
    var fields = form.querySelectorAll('[required]');
    for (var i = 0; i < fields.length; i++) {
        if (!fields[i].value.trim()) {
            return invalid(fields[i], 'Please fill in all required fields.');
        }
    }

    var email = form.querySelector('input[type="email"]');
    var phone = form.querySelector('input[type="tel"]');
    var date = form.querySelector('input[type="date"]');

    var emailPattern = /^[a-z0-9_%+-]+(\.[a-z0-9_%+-]+)*@[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+(-[a-z0-9]+)*)*\.[a-z]{2,}$/i;
    var phonePattern = /^[0-9]{10,11}$/;

    if (email && !emailPattern.test(email.value.trim())) {
        return invalid(email, 'Invalid email address. Please check the format.');
    }
    if (phone && !phonePattern.test(phone.value.trim())) {
        return invalid(phone, 'Phone number must contain 10 or 11 digits.');
    }
    if (date && date.value < today()) {
        return invalid(date, 'Preferred date cannot be in the past.');
    }
    return true;
}

function setupForm(name, message) {
    var form = byId(name + '-form');
    var status = byId(name + '-status');
    if (!form || !status) return;

    form.addEventListener('input', function () {
        status.textContent = '';
    });
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!validate(form)) return;
        status.textContent = message;
        form.reset();
        if (name === 'booking') updatePets();
        alert(message);
    });
}


document.addEventListener('DOMContentLoaded', function () {
    var dateInput = document.querySelector('#booking-form input[type="date"]');
    if (dateInput) dateInput.min = today();

    var serviceSelect = byId('booking-service');
    if (serviceSelect) {
        var params = new URLSearchParams(window.location.search);
        var svc = params.get('service');
        if (/^[012]$/.test(svc || '')) {
            serviceSelect.selectedIndex = Number(svc) + 1;
        }
        serviceSelect.addEventListener('change', updatePets);
        updatePets();
    }

    if (byId('enquire')) {
        byId('enquire').addEventListener('click', function () {
            var input = document.querySelector('#adoption-form input');
            if (input) input.focus();
        });
    }

    setupForm('booking', 'Your demo booking request has been recorded. No real appointment was created.');
    setupForm('adoption', 'Thank you! Your demo adoption enquiry has been recorded.');
    setupForm('partner', 'Thank you! Your demo partner enquiry has been recorded.');

    var checkoutForm = byId('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!validate(checkoutForm)) return;
            for (var i = 0; i < cart.length; i++) cart[i] = 0;
            renderCart();
            if (byId('order-id')) {
                byId('order-id').textContent = 'Demo Order ID: PW-' + Math.floor(100000 + Math.random() * 900000);
            }
            checkoutForm.reset();
            showModal('success-modal');
        });
    }


});
