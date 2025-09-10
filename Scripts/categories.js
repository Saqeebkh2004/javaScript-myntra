// Category definitions and their display names
const categories = {
    men: {
        keywords: ['Men', 'mens', 'masculine', 'male', 'gents', 'boys'],
        displayName: "Men's Fashion"
    },
    women: {
        keywords: ['Women', 'womens', 'feminine', 'female', 'ladies', 'girls'],
        displayName: "Women's Fashion"
    },
    kids: {
        keywords: ['Kids', 'children', 'child', 'baby', 'babies', 'junior'],
        displayName: "Kids Fashion"
    },
    homeLiving: {
        keywords: ['Home', 'Living', 'household', 'furniture', 'decor', 'kitchen'],
        displayName: "Home & Living"
    },
    beauty: {
        keywords: ['Beauty', 'cosmetics', 'makeup', 'skincare', 'grooming'],
        displayName: "Beauty"
    },
    studio: {
        keywords: ['Studio', 'designer', 'premium', 'exclusive'],
        displayName: "Studio Collection"
    }
};

// Get current category from page URL
function getCurrentCategory() {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '');
    return page;
}

// Filter items by category
function filterItemsByCategory(category) {
    // First try to filter by explicit category property
    let filteredItems = items.filter(item => item.category === category);
    
    // If no items found, try using keywords
    if (filteredItems.length === 0 && categories[category]) {
        const keywords = categories[category].keywords;
        filteredItems = items.filter(item => {
            const searchText = `${item.company} ${item.item_name}`.toLowerCase();
            return keywords.some(keyword => searchText.includes(keyword.toLowerCase()));
        });
    }
}

// Initialize category page
function initializeCategoryPage() {
    const category = getCurrentCategory();
    if (category) {
        const filteredItems = filterItemsByCategory(category);
        displayFilteredItems(filteredItems);
    }
}

// Display filtered items
function displayFilteredItems(filteredItems) {
    const container = document.querySelector('.items-container');
    if (!container) return;

    let innerHTML = '';
    filteredItems.forEach(item => {
        innerHTML += `
            <div class="item-container">
                <img src="../${item.image}" alt="${item.item_name}" class="item-image">
                <div class="rating">
                    ${item.rating.stars} ⭐ | ${item.rating.count} Ratings
                </div>
                <div class="company">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price">
                    <span class="current-price">₹${item.current_price}</span>
                    <span class="original-price">₹${item.original_price}</span>
                    <span class="discount">(${item.discount_percentage}% OFF)</span>
                </div>
                <button class="btn-add-bag" onclick="addToBag('${item.id}')">Add to Cart</button>
            </div>`;
    });

    container.innerHTML = innerHTML;
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search_input');
    if (!searchInput) return;

    searchInput.addEventListener('input', debounce(function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const currentCategory = getCurrentCategory();
        let filteredItems = items;

        // First filter by category if we're on a category page
        if (currentCategory && categories[currentCategory]) {
            filteredItems = filterItemsByCategory(currentCategory);
        }

        // Then filter by search term
        if (searchTerm) {
            filteredItems = filteredItems.filter(item => {
                const searchText = `${item.company} ${item.item_name}`.toLowerCase();
                return searchText.includes(searchTerm);
            });
        }

        displayFilteredItems(filteredItems);
    }, 300));
}

// Debounce function to limit search frequency
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializeCategoryPage();
        initializeSearch();
    });
} else {
    initializeCategoryPage();
    initializeSearch();
}
