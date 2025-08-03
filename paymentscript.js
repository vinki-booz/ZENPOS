document.addEventListener('DOMContentLoaded', () => {
    // --- THEME TOGGLE LOGIC ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    root.setAttribute('data-theme', savedTheme);
    if (themeToggleBtn) {
        themeToggleBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
        themeToggleBtn.addEventListener('click', () => {
            const newTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeToggleBtn.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        });
    }

    // --- DYNAMIC PLAN DETAILS LOGIC ---
    const params = new URLSearchParams(window.location.search);
    const plan = params.get('plan');
    const planInfoContainer = document.getElementById('plan-info');
    
    const plans = {
        starter: {
            name: 'Starter Plan',
            price: 49,
            features: ['Core POS Functionality', 'Inventory Management', 'Sales Reporting', 'Email Support']
        },
        pro: {
            name: 'Pro Plan',
            price: 99,
            features: ['Everything in Starter', 'Advanced Analytics', 'Customer Loyalty Program', 'E-commerce Integration', 'Priority Phone Support']
        },
        enterprise: {
            name: 'Enterprise Plan',
            price: 'Custom',
            features: ['Everything in Pro', 'Multi-Location Management', 'Dedicated Account Manager', 'Custom API Access', 'On-site Training']
        }
    };

    const selectedPlan = plans[plan] || plans.pro; // Default to Pro if no plan is specified

    let featuresHTML = selectedPlan.features.map(feature => `<li>${feature}</li>`).join('');
    
    planInfoContainer.innerHTML = `
    <h3>${selectedPlan.name}</h3>
    <ul class="plan-details">
        ${featuresHTML}
    </ul>
    `;
    
    const costBreakdown = document.querySelector('.cost-breakdown');
    const ctaButton = document.querySelector('.cta');

    if (costBreakdown && ctaButton) {
        if (selectedPlan.price !== 'Custom') {
            const subtotal = selectedPlan.price;
            const taxes = subtotal * 0.0825; // Example tax rate of 8.25%
            const total = subtotal + taxes;
            const subtotalPrice = document.getElementById('subtotal-price');
            const totalPrice = document.getElementById('total-price');

            if (subtotalPrice) subtotalPrice.textContent = `$${subtotal.toFixed(2)}`;
            if (totalPrice) totalPrice.textContent = `$${total.toFixed(2)}`;

        } else {
            costBreakdown.innerHTML = '<li>Contact sales for a custom quote.</li>';
            ctaButton.textContent = 'Contact Sales';
        }
    }

    // --- FORM VALIDATION LOGIC ---
    const form = document.getElementById('checkout-form');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            if (validateForm()) {
                alert('Payment Confirmed!');
                form.reset();
            }
        });
    }

    function validateForm() {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], select[required]');

        inputs.forEach(input => {
            const errorMessage = input.parentElement.querySelector('.error-message');
            if (!input.value.trim()) {
                errorMessage.textContent = 'This field is required.';
                isValid = false;
            } else if (input.pattern && !new RegExp(input.pattern).test(input.value)) {
                errorMessage.textContent = 'Please enter a valid format.';
                isValid = false;
            } else {
                errorMessage.textContent = '';
            }
        });

        return isValid;
    }
});