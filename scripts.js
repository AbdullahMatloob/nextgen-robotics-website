
const productImages = document.querySelectorAll('.product-card img');
if (productImages.length > 0) {
    productImages.forEach(img => {
        img.addEventListener('click', () => {
            const productName = img.alt || img.closest('.product-card').querySelector('h3').innerText;
            sessionStorage.setItem('selectedProduct', productName);
            window.location.href = 'prices.html';
        });
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const selectedProduct = sessionStorage.getItem('selectedProduct');
    if (selectedProduct) {
        const productElements = document.querySelectorAll('.product-price');
        productElements.forEach(el => {
            const title = el.querySelector('h3').innerText;
            if (title === selectedProduct) {
                el.scrollIntoView({ behavior: 'smooth' });
            }
        });
        sessionStorage.removeItem('selectedProduct');
    }
});

const navLinks = document.querySelectorAll('header nav ul li a[href^="#"]');
if (navLinks.length > 0) {
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            alert('Thank you! Your message has been sent.');
            contactForm.reset();
        });
    }
});

const cartButtons = document.querySelectorAll('.add-to-cart');

cartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productSection = button.closest('.product-price');
        const productName = productSection.querySelector('h2').textContent;
        const productPrice = productSection.querySelector('p').textContent;

        alert(`${productName} (${productPrice}) has been added to your cart!`);
    });
});

const buyButtons = document.querySelectorAll('.buy-now');

buyButtons.forEach(button => {
    button.addEventListener('click', () => {
        window.location.href = 'contacts.html'; 
    });
});


