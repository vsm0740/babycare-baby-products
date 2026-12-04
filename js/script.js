
// =================================
// BABYCARE PRODUCT DETAILS
// =================================

const products = {
    diapers: {
        name: "Disposable Baby Diapers",
        category: "Diapers & Wipes",
        price: 499,
        image: "image/diaper.jpg",
        description: "Keep your little one comfortable with our soft and gentle disposable baby diapers. Designed for everyday comfort and convenience.",
        features: [
            "Soft and gentle material",
            "Comfortable everyday use",
            "Easy to use and convenient"
        ]
    },

    wipes: {
        name: "Baby Wipes",
        category: "Diapers & Wipes",
        price: 199,
        image: "image/wipes.jpg",
        description: "Gentle baby wipes designed for everyday cleaning and care. A convenient choice for parents.",
        features: [
            "Soft cleaning material",
            "Easy to carry",
            "Suitable for everyday care"
        ]
    },

    bottle: {
        name: "Baby Feeding Bottle",
        category: "Feeding & Nursing",
        price: 299,
        image: "image/bottle.jpg",
        description: "A convenient feeding bottle designed to make feeding time easier for parents and babies.",
        features: [
            "Easy to hold",
            "Convenient feeding design",
            "Easy to clean"
        ]
    },

    bibs: {
        name: "Baby Bibs",
        category: "Feeding & Nursing",
        price: 149,
        image: "image/bib.jpg",
        description: "Comfortable baby bibs that help keep your little one's clothes clean during feeding time.",
        features: [
            "Comfortable material",
            "Useful during feeding",
            "Easy to use"
        ]
    },

    onesie: {
        name: "Baby Onesie",
        category: "Baby Clothing",
        price: 399,
        image: "image/onesie.jpg",
        description: "A soft and comfortable baby onesie designed for everyday wear and easy dressing.",
        features: [
            "Soft fabric",
            "Comfortable fit",
            "Suitable for everyday wear"
        ]
    },

    sleepwear: {
        name: "Baby Sleepwear",
        category: "Baby Clothing",
        price: 449,
        image: "image/sleepwear.jpg",
        description: "Comfortable sleepwear designed to keep your baby cozy during rest time.",
        features: [
            "Soft fabric",
            "Comfortable design",
            "Easy to wear"
        ]
    },

    crib: {
        name: "Baby Crib",
        category: "Nursery & Maternity",
        price: 2499,
        image: "image/crib.jpg",
        description: "A nursery essential designed to provide a dedicated sleeping space for your little one.",
        features: [
            "Nursery essential",
            "Practical design",
            "Designed for baby rooms"
        ]
    },

    toy: {
        name: "Baby Toys",
        category: "Nursery & Maternity",
        price: 299,
        image: "image/toys.jpg",
        description: "Fun baby toys to introduce playful activities and make playtime enjoyable.",
        features: [
            "Playtime essential",
            "Fun design",
            "For supervised play"
        ]
    }
};


// =================================
// PRODUCT DETAILS PAGE
// =================================

const productImage = document.getElementById("productImage");

if (productImage) {

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");
    const selectedProduct = products[productId];

    if (selectedProduct) {

        productImage.src = selectedProduct.image;
        productImage.alt = selectedProduct.name;

        document.getElementById("productName").textContent =
            selectedProduct.name;

        document.getElementById("productCategory").textContent =
            selectedProduct.category;

        document.getElementById("productPrice").textContent =
            "₹" + selectedProduct.price;

        document.getElementById("productDescription").textContent =
            selectedProduct.description;

        document.getElementById("productFeatures").innerHTML =
            selectedProduct.features.map(feature =>
                `<p>✓ ${feature}</p>`
            ).join("");

    } else {

        document.getElementById("productName").textContent =
            "Product Not Found";

        document.getElementById("productDescription").textContent =
            "Please return to the products page and select a product.";
    }
}


// =================================
// TOAST NOTIFICATION
// =================================

function showToast(message) {

    let toast = document.getElementById("toastMessage");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toastMessage";
        document.body.appendChild(toast);
    }

    toast.textContent = "✓ " + message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);
}


// =================================
// BABYCARE SHOPPING CART
// =================================

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("babycareCart")) || [];
} catch (error) {
    cart = [];
}


// SAVE CART

function saveCart() {
    localStorage.setItem("babycareCart", JSON.stringify(cart));
}


// ADD PRODUCT TO CART

function addToCart(productId, quantity = 1) {

    const product = products[productId];

    if (!product) {
        showToast("Product not found!");
        return;
    }

    quantity = Math.max(1, parseInt(quantity) || 1);

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            quantity: quantity
        });
    }

    saveCart();

    showToast(product.name + " added to cart!");
}


// =================================
// PRODUCTS PAGE BUTTONS
// =================================

document.querySelectorAll(".product-card").forEach(card => {

    const button = card.querySelector("button");
    const link = card.querySelector('a[href*="product-details.html"]');

    if (button && link) {

        button.addEventListener("click", function () {

            const productId = new URL(link.href).searchParams.get("id");

            addToCart(productId);

        });
    }
});


// =================================
// PRODUCT DETAILS PAGE BUTTON
// =================================

const detailCartButton = document.getElementById("addToCart");

if (detailCartButton) {

    detailCartButton.addEventListener("click", function () {

        const params = new URLSearchParams(window.location.search);
        const productId = params.get("id");

        const quantityInput = document.getElementById("quantity");
        const quantity = quantityInput ? quantityInput.value : 1;

        addToCart(productId, quantity);

    });
}


// =================================
// DISPLAY CART ITEMS
// =================================

function displayCart() {

    const cartItemsContainer = document.getElementById("cartItems");

    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Explore our products and add something for your little one.</p>
                <a href="products.html" class="continue-shopping">
                    ← Continue Shopping
                </a>
            </div>
        `;

    } else {

        cart.forEach(item => {

            const product = products[item.id];

            if (!product) return;

            const itemTotal = product.price * item.quantity;

            subtotal += itemTotal;

            cartItemsContainer.innerHTML += `
                <div class="cart-item">

                    <img src="${product.image}" alt="${product.name}">

                    <div class="cart-item-info">

                        <h3>${product.name}</h3>

                        <p>₹${product.price}</p>

                        <div class="cart-quantity">

                            <button data-action="decrease" data-id="${item.id}">
                                −
                            </button>

                            <span>${item.quantity}</span>

                            <button data-action="increase" data-id="${item.id}">
                                +
                            </button>

                        </div>

                        <button class="remove-cart-item"
                            data-action="remove"
                            data-id="${item.id}">
                            Remove
                        </button>

                    </div>

                    <strong>₹${itemTotal}</strong>

                </div>
            `;
        });

    }

    const subtotalElement = document.getElementById("cartSubtotal");
    const deliveryElement = document.getElementById("cartDelivery");
    const totalElement = document.getElementById("cartTotal");

    if (subtotalElement) {
        subtotalElement.textContent = "₹" + subtotal;
    }

    if (deliveryElement) {
        deliveryElement.textContent = "Free";
    }

    if (totalElement) {
        totalElement.textContent = "₹" + subtotal;
    }
}


// =================================
// CART BUTTON ACTIONS
// =================================

const cartItemsContainer = document.getElementById("cartItems");

if (cartItemsContainer) {

    cartItemsContainer.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const productId = button.dataset.id;
        const action = button.dataset.action;

        const item = cart.find(item => item.id === productId);

        if (action === "increase" && item) {
            item.quantity++;
        }

        if (action === "decrease" && item) {

            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(item => item.id !== productId);
            }
        }

        if (action === "remove") {
            cart = cart.filter(item => item.id !== productId);
        }

        saveCart();
        displayCart();

    });
}


// =================================
// LOAD CART WHEN PAGE OPENS
// =================================

displayCart();

// =================================
// BABYCARE CHECKOUT PAGE
// =================================

// Display products in checkout summary
function displayCheckoutSummary() {
    const checkoutItems = document.getElementById("checkoutItems");

    if (!checkoutItems) return;

    let subtotal = 0;
    checkoutItems.innerHTML = "";

    cart.forEach(item => {
        const product = products[item.id];

        if (!product) return;

        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;

        checkoutItems.innerHTML += `
            <div class="checkout-product">
                <span>${product.name} × ${item.quantity}</span>
                <strong>₹${itemTotal}</strong>
            </div>
        `;
    });

    document.getElementById("checkoutSubtotal").textContent = "₹" + subtotal;
    document.getElementById("checkoutDelivery").textContent = "Free";
    document.getElementById("checkoutTotal").textContent = "₹" + subtotal;
}

// Place order
const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {

    displayCheckoutSummary();

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            showToast("Your cart is empty!");
            return;
        }

        const customerName = document.getElementById("fullName").value;

        // Clear cart after successful demo order
        cart = [];
        saveCart();

        showToast("Order placed successfully! Thank you, " + customerName + "!");

        // Return to Home page
        setTimeout(function() {
            window.location.href = "index.html";
        }, 2500);

    });
}

// =================================
// BABYCARE REGISTRATION
// =================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const phone = document.getElementById("registerPhone").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            showToast("Passwords do not match!");
            return;
        }

        let users = JSON.parse(localStorage.getItem("babycareUsers")) || [];

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            showToast("Email is already registered!");
            return;
        }

        users.push({
            name: name,
            email: email,
            phone: phone,
            password: password
        });

        localStorage.setItem("babycareUsers", JSON.stringify(users));

        showToast("Registration successful!");

        registerForm.reset();

        setTimeout(function() {
            window.location.href = "account.html";
        }, 2000);

    });
}

// =================================
// BABYCARE LOGIN
// =================================

const loginForm = document.getElementById("accountLoginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        let users = [];

        try {
            users = JSON.parse(localStorage.getItem("babycareUsers")) || [];
        } catch (error) {
            users = [];
        }

        const loggedInUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (loggedInUser) {

            localStorage.setItem("babycareCurrentUser", JSON.stringify({
                name: loggedInUser.name,
                email: loggedInUser.email
            }));

            showToast("Login successful! Welcome " + loggedInUser.name);

            setTimeout(function() {
                window.location.href = "index.html";
            }, 1500);

        } else {
            showToast("Invalid email or password!");
        }

    });
}

// =================================
// BABYCARE PRODUCT SEARCH & FILTERS
// =================================

const productSearch = document.getElementById("productSearch");
const searchButton = document.getElementById("searchButton");

const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");

const resetFilters = document.getElementById("resetFilters");
const filterMessage = document.getElementById("filterMessage");


function applyProductFilters() {

    const searchValue = productSearch
        ? productSearch.value.toLowerCase().trim()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "all";

    const selectedPrice = priceFilter
        ? priceFilter.value
        : "all";

    const cards = document.querySelectorAll(".product-card");

    let visibleCount = 0;

    cards.forEach(card => {

        const productName = card.textContent.toLowerCase();

        const productLink = card.querySelector(
            'a[href*="product-details.html"]'
        );

        const productId = productLink
            ? new URL(productLink.href).searchParams.get("id")
            : "";

        const product = products[productId];

        if (!product) return;

        // SEARCH FILTER
        const matchesSearch = productName.includes(searchValue);

        // CATEGORY FILTER
        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        // PRICE FILTER
        let matchesPrice = true;

        if (selectedPrice === "0-300") {
            matchesPrice = product.price < 300;
        }

        else if (selectedPrice === "300-500") {
            matchesPrice =
                product.price >= 300 && product.price <= 500;
        }

        else if (selectedPrice === "500+") {
            matchesPrice = product.price > 500;
        }

        // DISPLAY MATCHING PRODUCTS
        if (matchesSearch && matchesCategory && matchesPrice) {

            card.style.display = "";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    if (filterMessage) {
        filterMessage.textContent =
            visibleCount + " product(s) found";
    }

}


// SEARCH
if (productSearch) {
    productSearch.addEventListener("input", applyProductFilters);
}

// SEARCH BUTTON
if (searchButton) {
    searchButton.addEventListener("click", applyProductFilters);
}

// CATEGORY FILTER
if (categoryFilter) {
    categoryFilter.addEventListener("change", applyProductFilters);
}

// PRICE FILTER
if (priceFilter) {
    priceFilter.addEventListener("change", applyProductFilters);
}

// RESET FILTERS
if (resetFilters) {

    resetFilters.addEventListener("click", function() {

        if (productSearch) {
            productSearch.value = "";
        }

        if (categoryFilter) {
            categoryFilter.value = "all";
        }

        if (priceFilter) {
            priceFilter.value = "all";
        }

        applyProductFilters();

    });

}

// INITIAL DISPLAY
if (categoryFilter && priceFilter) {
    applyProductFilters();
}

// =================================
// BABYCARE PROFILE FUNCTIONALITY
// =================================

const profilePage = document.querySelector(".profile-page");

if (profilePage) {

    // GET LOGGED-IN USER
    let currentUser = JSON.parse(
        localStorage.getItem("babycareCurrentUser")
    );

    let users = JSON.parse(
        localStorage.getItem("babycareUsers")
    ) || [];

    // DISPLAY USER DETAILS
    const nameDisplay = document.getElementById("profileName");
    const emailDisplay = document.getElementById("profileEmail");
    const phoneDisplay = document.getElementById("profilePhone");

    function displayProfile() {

        if (!currentUser) {
            nameDisplay.textContent = "Guest";
            emailDisplay.textContent = "Not logged in";
            phoneDisplay.textContent = "Not available";
            return;
        }

        const user = users.find(
            u => u.email === currentUser.email
        );

        nameDisplay.textContent = currentUser.name;
        emailDisplay.textContent = currentUser.email;
        phoneDisplay.textContent = user?.phone || "Not available";
    }

    displayProfile();

    // EDIT PROFILE
    const editButton = document.getElementById("editProfileBtn");
    const editForm = document.getElementById("editProfileForm");

    editButton.addEventListener("click", function() {

        if (!currentUser) {
            alert("Please login first!");
            return;
        }

        const user = users.find(
            u => u.email === currentUser.email
        );

        document.getElementById("editName").value = currentUser.name;
        document.getElementById("editEmail").value = currentUser.email;
        document.getElementById("editPhone").value = user?.phone || "";

        editForm.hidden = false;
        editButton.hidden = true;
    });

    document.getElementById("cancelProfileBtn").addEventListener(
        "click", function() {
            editForm.hidden = true;
            editButton.hidden = false;
        }
    );

    editForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!currentUser) {
            alert("Please login first!");
            return;
        }

        const oldEmail = currentUser.email;
        const name = document.getElementById("editName").value.trim();
        const email = document.getElementById("editEmail").value.trim().toLowerCase();
        const phone = document.getElementById("editPhone").value.trim();

        const duplicate = users.find(
            u => u.email === email && u.email !== oldEmail
        );

        if (duplicate) {
            alert("This email is already registered!");
            return;
        }

        const userIndex = users.findIndex(
            u => u.email === oldEmail
        );

        if (userIndex === -1) {
            alert("User account not found!");
            return;
        }

        users[userIndex].name = name;
        users[userIndex].email = email;
        users[userIndex].phone = phone;

        localStorage.setItem("babycareUsers", JSON.stringify(users));

        currentUser = { name: name, email: email };

        localStorage.setItem(
            "babycareCurrentUser",
            JSON.stringify(currentUser)
        );

        displayProfile();

        editForm.hidden = true;
        editButton.hidden = false;

        alert("Profile updated successfully!");

    });

    // ADD ADDRESS
    const addressForm = document.getElementById("addressForm");
    const addressButton = document.getElementById("addAddressBtn");
    const addressList = document.getElementById("addressList");

    let addresses = JSON.parse(
        localStorage.getItem("babycareAddresses")
    ) || [];

    function displayAddresses() {

        addressList.innerHTML = "";

        if (addresses.length === 0) {
            addressList.innerHTML = "<p>No address added yet.</p>";
            return;
        }

        addresses.forEach(function(address, index) {

            const div = document.createElement("div");

            const heading = document.createElement("h3");
            heading.textContent = address.name;

            const details = document.createElement("p");
            details.textContent =
                address.phone + " | " +
                address.details + ", " +
                address.city + " - " +
                address.pincode;

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function() {
                addresses.splice(index, 1);

                localStorage.setItem(
                    "babycareAddresses",
                    JSON.stringify(addresses)
                );

                displayAddresses();
            });

            div.appendChild(heading);
            div.appendChild(details);
            div.appendChild(removeButton);

            addressList.appendChild(div);

        });
    }

    displayAddresses();

    addressButton.addEventListener("click", function() {
        addressForm.hidden = false;
        addressButton.hidden = true;
    });

    document.getElementById("cancelAddressBtn").addEventListener(
        "click", function() {
            addressForm.hidden = true;
            addressButton.hidden = false;
        }
    );

    addressForm.addEventListener("submit", function(event) {

        event.preventDefault();

        addresses.push({
            name: document.getElementById("addressName").value.trim(),
            phone: document.getElementById("addressPhone").value.trim(),
            details: document.getElementById("addressDetails").value.trim(),
            city: document.getElementById("addressCity").value.trim(),
            pincode: document.getElementById("addressPincode").value.trim()
        });

        localStorage.setItem(
            "babycareAddresses",
            JSON.stringify(addresses)
        );

        addressForm.reset();
        addressForm.hidden = true;
        addressButton.hidden = false;

        displayAddresses();

        alert("Address saved successfully!");

    });

    // BABY REGISTRY
    const registryForm = document.getElementById("registryForm");
    const registryButton = document.getElementById("createRegistryBtn");
    const registryDisplay = document.getElementById("registryDisplay");

    function displayRegistry() {

        const registry = JSON.parse(
            localStorage.getItem("babycareProfileRegistry")
        );

        registryDisplay.innerHTML = "";

        if (!registry) {
            registryDisplay.innerHTML =
                "<p>Create a list of essential items for your little one.</p>";
            return;
        }

        const title = document.createElement("h3");
        title.textContent = registry.name;

        const date = document.createElement("p");
        date.textContent = "Event date: " + registry.date;

        registryDisplay.appendChild(title);
        registryDisplay.appendChild(date);
    }

    displayRegistry();

    registryButton.addEventListener("click", function() {
        registryForm.hidden = false;
        registryButton.hidden = true;
    });

    document.getElementById("cancelRegistryBtn").addEventListener(
        "click", function() {
            registryForm.hidden = true;
            registryButton.hidden = false;
        }
    );

    registryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const registry = {
            name: document.getElementById("registryName").value.trim(),
            date: document.getElementById("registryDate").value
        };

        localStorage.setItem(
            "babycareProfileRegistry",
            JSON.stringify(registry)
        );

        registryForm.reset();
        registryForm.hidden = true;
        registryButton.hidden = false;

        displayRegistry();

        alert("Baby Registry created successfully!");

    });

}
// CONTACT FORM DEMO
const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        contactMessage.textContent =
            "Thank you! Your message has been sent successfully.";

        contactMessage.style.color = "green";

        contactForm.reset();
    });
}