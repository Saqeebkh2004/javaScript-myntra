let bagItems;
onLoad();

function onLoad(){
   let  bagItemsStr = localStorage.getItem('bagItems'); 
   bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
    displayItemsOnHomePage();
    displayBagIcon();
}

function addToBag(itemId) {
  bagItems.unshift(itemId); // Add new items at the start of the array
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displayBagIcon();
}

function displayBagIcon(){
    let bagItemCountElement = document.querySelector(".bag-item-count");
    if(!bagItemCountElement) return;
    
    if(bagItems.length > 0){
        bagItemCountElement.style.visibility = 'visible';
        bagItemCountElement.innerText = bagItems.length;
    } else {
        bagItemCountElement.style.visibility = 'hidden';
    }
}

function displayItemsOnHomePage() {
let itemsContainerElement = document.querySelector(".items-container");
 if(!itemsContainerElement){
    return;
 }

let innerHTML = '';
items.forEach(item => {
    innerHTML += ` 
               <div class="item-container">
                <div class="image-wrapper">
                    <img src="${item.image}" alt="${item.item_name}" class="item-image">
                </div>
                <div class="rating">
                    ${item.rating.stars}  &#9733 |
                    ${item.rating.count}  Ratings
                </div>
            <div class="company">
                ${item.company}
            </div>
            <div class="item-name">
                ${item.item_name}
            </div>
            <div class="price">
                <span class="current-price">₹${item.current_price}</span>
                <span class="original-price">₹${item.original_price}</span>
                <span class="discount">(${item.discount_percentage}% OFF)</span>
            </div>
        <button class="btn-add-bag" onclick="addToBag('${item.id}');">Add to Cart</button>
        </div>`

});

itemsContainerElement.innerHTML = innerHTML;
};

// Search functionality
const searchInput = document.querySelector('.search_input');
const searchBar = document.querySelector('.search_bar');
const searchSuggestions = document.createElement('div');
searchSuggestions.className = 'search_suggestions';
searchBar.appendChild(searchSuggestions);

// Get all items from items array
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        searchBar.classList.remove('active');
        searchSuggestions.innerHTML = '';
        return;
    }

    const filteredItems = items.filter(item => 
        item.item_name.toLowerCase().includes(searchTerm) || 
        item.company.toLowerCase().includes(searchTerm)
    ).slice(0, 5); // Limit to 5 suggestions

    if (filteredItems.length > 0) {
        searchBar.classList.add('active');
        searchSuggestions.innerHTML = filteredItems.map(item => `
            <div class="suggestion_item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.item_name}">
                <div class="suggestion_details">
                    <div class="suggestion_name">${item.item_name}</div>
                    <div class="suggestion_category">${item.company}</div>
                </div>
            </div>
        `).join('');
    } else {
        searchSuggestions.innerHTML = `
            <div class="suggestion_item">
                <div class="suggestion_details">
                    <div class="suggestion_name">No results found</div>
                </div>
            </div>
        `;
    }
});

// Close suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!searchBar.contains(e.target)) {
        searchBar.classList.remove('active');
    }
});

// Handle suggestion click
searchSuggestions.addEventListener('click', (e) => {
    const suggestionItem = e.target.closest('.suggestion_item');
    if (suggestionItem) {
        const itemId = suggestionItem.dataset.id;
        addToBag(itemId);
        searchInput.value = '';
        searchBar.classList.remove('active');
    }
});