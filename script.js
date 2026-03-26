/// Initialize AOS Animation
AOS.init({
    duration: 1000,
    once: true,
});

// Navbar background change on scroll
window.onscroll = function () {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        nav.classList.add('bg-white', 'shadow');
    } else {
        nav.classList.remove('bg-white', 'shadow');
    }
};

// Smooth click focus for Service cards
const cards = document.querySelectorAll('.service-card');
cards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove active class from others
        cards.forEach(c => c.classList.remove('active-focus'));
        // Add to clicked
        card.classList.add('active-focus');
    });
});

console.log("Elite Dental Website Loaded Successfully!");

document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // 1. Apna WhatsApp Number yahan dalein (Country code ke saath, bina '+')
    const phoneNumber = "918839144701";

    // 2. Form values nikalna
    const name = document.getElementById('name').value;
    const treatment = document.getElementById('treatment').value;
    const date = document.getElementById('date').value;
    const message = document.getElementById('userMsg').value || "No extra message";

    // 3. Message format karna (Professional Layout)
    const waMessage = `*New Appointment Request*%0A%0A` +
        `*Name:* ${name}%0A` +
        `*Treatment:* ${treatment}%0A` +
        `*Preferred Date:* ${date}%0A` +
        `*Note:* ${message}%0A%0A` +
        `_Please confirm my slot._`;

    // 4. WhatsApp link par redirect karna
    const url = `https://wa.me/${phoneNumber}?text=${waMessage}`;
    window.open(url, '_blank').focus();
});