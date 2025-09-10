document.addEventListener('DOMContentLoaded', function() {
    // Get bag items from localStorage
    let bagItems = localStorage.getItem('bagItems') ? JSON.parse(localStorage.getItem('bagItems')) : [];
    
    // Initialize summary variables
    let totalMRP = 0;
    let discount = 0;
    let finalAmount = 0;

    // Update order summary
    function updateOrderSummary() {
        const itemsSummaryContainer = document.querySelector('.items-summary');
        let summaryHTML = '';

        bagItems.forEach(itemId => {
            const item = items.find(i => i.id === itemId);
            if (item) {
                totalMRP += item.original_price;
                discount += (item.original_price - item.current_price);
                
                summaryHTML += `
                    <div class="summary-item">
                        <div class="item-details">
                            <div class="item-name">${item.item_name}</div>
                            <div class="item-price">₹${item.current_price}</div>
                        </div>
                    </div>
                `;
            }
        });

        itemsSummaryContainer.innerHTML = summaryHTML;
        finalAmount = totalMRP - discount;

        // Update price summary
        document.querySelector('.total-mrp').textContent = `₹${totalMRP}`;
        document.querySelector('.discount-mrp').textContent = `-₹${discount}`;
        document.querySelector('.final-amount').textContent = `₹${finalAmount}`;
    }

    // Handle address type selection
    const typeButtons = document.querySelectorAll('.type-btn');
    typeButtons.forEach(button => {
        button.addEventListener('click', () => {
            typeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    // Handle form submission
    const addressForm = document.querySelector('.address-form');
    const continueButton = document.querySelector('.continue-btn');

    continueButton.addEventListener('click', () => {
        const name = document.getElementById('name').value;
        const mobile = document.getElementById('mobile').value;
        const pincode = document.getElementById('pincode').value;
        const address = document.getElementById('address').value;
        const locality = document.getElementById('locality').value;
        const city = document.getElementById('city').value;
        const state = document.getElementById('state').value;

        // Basic validation
        if (!name || !mobile || !pincode || !address || !locality || !city || !state) {
            alert('Please fill in all required fields');
            return;
        }

        // Save address to localStorage
        const deliveryAddress = {
            name,
            mobile,
            pincode,
            address,
            locality,
            city,
            state,
            landmark: document.getElementById('landmark').value,
            type: document.querySelector('.type-btn.active').textContent
        };

        localStorage.setItem('deliveryAddress', JSON.stringify(deliveryAddress));

        // Proceed to payment (you can add your payment page routing here)
        alert('Proceeding to payment...');
        // window.location.href = 'payment.html';
    });

    // Load order summary on page load
    updateOrderSummary();

    // Form validation
    const mobileInput = document.getElementById('mobile');
    const pincodeInput = document.getElementById('pincode');

    mobileInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10);
    });

    pincodeInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);
    });
});
