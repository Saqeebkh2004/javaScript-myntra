let bagItemObjects = [];

function initializeBag() {
    // Make sure bagItems exists
    if (typeof bagItems === 'undefined') {
        bagItems = localStorage.getItem('bagItems') ? JSON.parse(localStorage.getItem('bagItems')) : [];
    }
}

function onLoad() {
    initializeBag();
    
    // Wait for items to be available
    if (typeof items === 'undefined') {
        console.error("Error: items array not found. Make sure to include items.js before bag.js");
        setTimeout(onLoad, 100); // Retry after 100ms
        return;
    }
    
    loadBagItemObjects();
    displayBagItems();
    displayBagSummary();
}

function loadBagItemObjects() {
    if (!bagItems) {
        bagItemObjects = [];
        return;
    }

    bagItemObjects = bagItems.map(itemId => {
        const foundItem = items.find(item => item.id === itemId);
        return foundItem;
    }).filter(item => item !== undefined);
}

// Start the initialization when the document is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onLoad);
} else {
    onLoad();
}

function displayBagItems() {
    let containerElement = document.querySelector('.bag-items-container');
    if (!containerElement) {
        console.error("Error: '.bag-items-container' element not found.");
        return;
    }

    // Make sure bagItemObjects is initialized
    if (!bagItemObjects) {
        bagItemObjects = [];
    }

    if (bagItemObjects.length === 0) {
        containerElement.innerHTML = '<div class="empty-bag">Your shopping bag is empty</div>';
        return;
    }

    let innerHTML = '';
    bagItemObjects.forEach(bagItem => {
        innerHTML += generateItemHTML(bagItem);
    });
    
    containerElement.innerHTML = innerHTML;

    // Add click handlers for remove buttons
    document.querySelectorAll('.remove-from-cart').forEach((button, index) => {
        button.addEventListener('click', () => removeFromCart(index));
    });

    // Update bag count in header
    updateBagCount();
}

function generateItemHTML(item) {
   return  `<div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}" alt="item image" />
            </div>
            <div class="item-right-part">
              <div class="company">${item.company}</div>
              <div class="item-name">${item.item_name}</div>
              <div class="price-container">
                <span class="current-price">Rs ${item.current_price}</span>
                <span class="original-price">Rs ${item.original_price}</span>
                <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.return_period} days</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item.delivery_date}</span>
              </div>
            </div>

            <div class="remove-from-cart" title="Remove from bag">X</div>
          </div>`;
}

function removeFromCart(index) {
    // Remove the item at the specified index
    bagItems.splice(index, 1);
    // Update localStorage
    localStorage.setItem('bagItems', JSON.stringify(bagItems));
    // Refresh the display
    loadBagItemObjects();
    displayBagItems();
    displayBagSummary();
    // Update the bag icon in case it needs to be hidden
    if (typeof displayBagIcon === 'function') {
        displayBagIcon();
    }
}

function updateBagCount() {
    const bagCountElement = document.querySelector('.bag-item-count');
    if (bagCountElement) {
        bagCountElement.textContent = bagItems.length;
    }
}

function displayBagSummary() {
    const container = document.querySelector('.bag-details-container');
    if (!container) return;

    const totalMRP = bagItemObjects.reduce((total, item) => total + item.original_price, 0);
    const totalDiscount = bagItemObjects.reduce((total, item) => 
        total + (item.original_price - item.current_price), 0);
    const convenienceFee = bagItemObjects.length > 0 ? 99 : 0;
    const totalAmount = totalMRP - totalDiscount + convenienceFee;

    container.innerHTML = `
        <div class="price-header">PRICE DETAILS (${bagItemObjects.length} Items) </div>
        <div class="price-item">
            <span class="price-item-tag">Total MRP</span>
            <span class="price-item-value">Rs${totalMRP}</span>
        </div>
        <div class="price-item">
            <span class="price-item-tag">Discount on MRP</span>
            <span class="price-item-value priceDetail-base-discount">-Rs${totalDiscount}</span>
        </div>
        <div class="price-item">
            <span class="price-item-tag">Convenience Fee</span>
            <span class="price-item-value">Rs ${convenienceFee}</span>
        </div>
        <hr>
        <div class="price-footer">
            <span class="price-item-tag">Total Amount</span>
            <span class="price-item-value">Rs ${totalAmount}</span>
        </div>
    `;

    // Update place order button visibility
    const placeOrderBtn = document.querySelector('.btn-place-order');
    if (placeOrderBtn) {
        placeOrderBtn.style.display = bagItemObjects.length > 0 ? 'block' : 'none';
    }
}