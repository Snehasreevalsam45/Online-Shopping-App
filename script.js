/* =====================================================
   AUTH
===================================================== */

let currentUser =
    JSON.parse(localStorage.getItem("currentUser")) || null;

const authPage =
    document.getElementById("authPage");

const shoppingPage =
    document.getElementById("shoppingPage");

const loginSection =
    document.getElementById("loginSection");

const registerSection =
    document.getElementById("registerSection");


/* ================= LOGIN / REGISTER ================= */

function showRegister() {

    loginSection.style.display = "none";
    registerSection.style.display = "block";

}

function showLogin() {

    registerSection.style.display = "none";
    loginSection.style.display = "block";

}


/* ================= PASSWORD ================= */

function togglePassword(inputId, button) {

    const input =
        document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";
        button.innerText = "🙈";

    } else {

        input.type = "password";
        button.innerText = "👁️";

    }

}


/* ================= TOAST ================= */

function showToast(message) {

    const toast =
        document.getElementById("toast");

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* =====================================================
   REGISTER
===================================================== */

document
    .getElementById("registerForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("regName").value.trim();

        const email =
            document.getElementById("regEmail").value.trim();

        const phone =
            document.getElementById("regPhone").value.trim();

        const password =
            document.getElementById("regPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const error =
            document.getElementById("registerError");


        if (!/^[A-Za-z ]+$/.test(name)) {

            error.innerText =
                "Name should contain only letters.";

            return;
        }


        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            error.innerText =
                "Enter a valid email address.";

            return;
        }


        if (!/^[6-9][0-9]{9}$/.test(phone)) {

            error.innerText =
                "Enter a valid 10 digit Indian phone number.";

            return;
        }


        if (password.length < 6) {

            error.innerText =
                "Password must contain at least 6 characters.";

            return;
        }


        if (password !== confirmPassword) {

            error.innerText =
                "Passwords do not match.";

            return;
        }


        const oldUser =
            JSON.parse(localStorage.getItem("user"));


        if (oldUser && oldUser.email === email) {

            error.innerText =
                "This email is already registered.";

            return;
        }


        const user = {

            name: name,
            email: email,
            phone: phone,
            password: password

        };


        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );


        error.innerText = "";

        showToast(
            "Registration successful! Please login."
        );


        document
            .getElementById("registerForm")
            .reset();

        showLogin();

    });


/* =====================================================
   LOGIN
===================================================== */

document
    .getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        const error =
            document.getElementById("loginError");


        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            error.innerText =
                "Enter a valid email address.";

            return;
        }


        const user =
            JSON.parse(localStorage.getItem("user"));


        if (!user) {

            error.innerText =
                "No account found. Please register first.";

            return;
        }


        if (
            email !== user.email ||
            password !== user.password
        ) {

            error.innerText =
                "Incorrect email or password.";

            return;
        }


        currentUser = user;

        localStorage.setItem(
            "currentUser",
            JSON.stringify(currentUser)
        );


        error.innerText = "";

        document
            .getElementById("loginForm")
            .reset();


        showShoppingPage();

    });


/* =====================================================
   SHOPPING PAGE
===================================================== */

function showShoppingPage() {

    authPage.style.display = "none";

    shoppingPage.style.display = "block";

    document
        .getElementById("userDisplay")
        .innerText =
        "Hi, " + currentUser.name;

    showWelcomePopup();

}


/* =====================================================
   WELCOME
===================================================== */

function showWelcomePopup() {

    document
        .getElementById("welcomeName")
        .innerText =
        "Welcome, " + currentUser.name + " 👋";

    document
        .getElementById("welcomePopup")
        .classList.add("show");

}


document
    .getElementById("closeWelcome")
    .addEventListener("click", function() {

        document
            .getElementById("welcomePopup")
            .classList.remove("show");

    });


document
    .getElementById("startShopping")
    .addEventListener("click", function() {

        document
            .getElementById("welcomePopup")
            .classList.remove("show");

        document
            .getElementById("products")
            .scrollIntoView({
                behavior: "smooth"
            });

    });


/* =====================================================
   PRODUCTS
===================================================== */

const products = [

    {
        id: 1,
        name: "Oversized T-Shirt",
        category: "Fashion",
        price: 699,
        oldPrice: 999,
        discount: "30% OFF",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 2,
        name: "Denim Jacket",
        category: "Fashion",
        price: 1499,
        oldPrice: 2199,
        discount: "32% OFF",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 3,
        name: "Casual Hoodie",
        category: "Fashion",
        price: 1199,
        oldPrice: 1799,
        discount: "33% OFF",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 4,
        name: "Summer Dress",
        category: "Fashion",
        price: 1299,
        oldPrice: 1899,
        discount: "31% OFF",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 5,
        name: "Classic Shirt",
        category: "Fashion",
        price: 899,
        oldPrice: 1299,
        discount: "30% OFF",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 6,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1999,
        oldPrice: 2999,
        discount: "33% OFF",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 7,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        oldPrice: 3999,
        discount: "37% OFF",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 8,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1299,
        oldPrice: 1999,
        discount: "35% OFF",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 9,
        name: "Wireless Mouse",
        category: "Electronics",
        price: 699,
        oldPrice: 999,
        discount: "30% OFF",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 10,
        name: "Mechanical Keyboard",
        category: "Electronics",
        price: 2199,
        oldPrice: 2999,
        discount: "27% OFF",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 11,
        name: "Running Shoes",
        category: "Footwear",
        price: 1799,
        oldPrice: 2499,
        discount: "28% OFF",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 12,
        name: "White Sneakers",
        category: "Footwear",
        price: 1599,
        oldPrice: 2299,
        discount: "30% OFF",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 13,
        name: "Sports Shoes",
        category: "Footwear",
        price: 1999,
        oldPrice: 2999,
        discount: "33% OFF",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 14,
        name: "Casual Sneakers",
        category: "Footwear",
        price: 1299,
        oldPrice: 1799,
        discount: "28% OFF",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 15,
        name: "Classic Loafers",
        category: "Footwear",
        price: 1699,
        oldPrice: 2399,
        discount: "29% OFF",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 16,
        name: "Leather Handbag",
        category: "Accessories",
        price: 1899,
        oldPrice: 2699,
        discount: "30% OFF",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 17,
        name: "Sunglasses",
        category: "Accessories",
        price: 799,
        oldPrice: 1199,
        discount: "33% OFF",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 18,
        name: "Leather Wallet",
        category: "Accessories",
        price: 699,
        oldPrice: 999,
        discount: "30% OFF",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 19,
        name: "Classic Watch",
        category: "Accessories",
        price: 2199,
        oldPrice: 3299,
        discount: "33% OFF",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 20,
        name: "Fashion Backpack",
        category: "Accessories",
        price: 1199,
        oldPrice: 1699,
        discount: "29% OFF",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 21,
        name: "Face Serum",
        category: "Beauty",
        price: 699,
        oldPrice: 999,
        discount: "30% OFF",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 22,
        name: "Lipstick Set",
        category: "Beauty",
        price: 599,
        oldPrice: 899,
        discount: "33% OFF",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 23,
        name: "Perfume",
        category: "Beauty",
        price: 999,
        oldPrice: 1499,
        discount: "33% OFF",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 24,
        name: "Makeup Brush Set",
        category: "Beauty",
        price: 799,
        oldPrice: 1199,
        discount: "33% OFF",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 25,
        name: "Skincare Kit",
        category: "Beauty",
        price: 1499,
        oldPrice: 2199,
        discount: "32% OFF",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 26,
        name: "Ceramic Coffee Mug",
        category: "Lifestyle",
        price: 399,
        oldPrice: 599,
        discount: "33% OFF",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 27,
        name: "Table Lamp",
        category: "Lifestyle",
        price: 999,
        oldPrice: 1499,
        discount: "33% OFF",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 28,
        name: "Indoor Plant",
        category: "Lifestyle",
        price: 499,
        oldPrice: 799,
        discount: "38% OFF",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 29,
        name: "Decorative Cushion",
        category: "Lifestyle",
        price: 599,
        oldPrice: 899,
        discount: "33% OFF",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 30,
        name: "Home Aroma Candle",
        category: "Lifestyle",
        price: 449,
        oldPrice: 699,
        discount: "36% OFF",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80"
    }

];


let cart = [];
let wishlist = [];
let currentCategory = "All";


/* =====================================================
   DISPLAY PRODUCTS
===================================================== */

function displayProducts() {

    const container =
        document.getElementById("productsContainer");

    const searchText =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase();

    const sort =
        document
            .getElementById("sortProducts")
            .value;


    let filteredProducts =
        products.filter(product => {

            const categoryMatch =
                currentCategory === "All" ||
                product.category === currentCategory;

            const searchMatch =
                product.name
                    .toLowerCase()
                    .includes(searchText);

            return categoryMatch && searchMatch;

        });


    if (sort === "low") {

        filteredProducts.sort(
            (a,b) => a.price - b.price
        );

    }

    if (sort === "high") {

        filteredProducts.sort(
            (a,b) => b.price - a.price
        );

    }

    if (sort === "rating") {

        filteredProducts.sort(
            (a,b) => b.rating - a.rating
        );

    }


    container.innerHTML = "";


    if (filteredProducts.length === 0) {

        container.innerHTML = `
            <div style="
                grid-column:1/-1;
                text-align:center;
                padding:50px;
            ">
                <h2>No products found 😔</h2>
                <p>Try another search.</p>
            </div>
        `;

        return;
    }


    filteredProducts.forEach(product => {

        const liked =
            wishlist.includes(product.id);


        container.innerHTML += `

            <div class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                    <span class="discount">
                        ${product.discount}
                    </span>

                    <button
                        class="wishlist-product"
                        data-id="${product.id}"
                    >
                        ${liked ? "❤️" : "♡"}
                    </button>

                </div>


                <div class="product-info">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <div class="rating">
                        ⭐ ${product.rating}
                    </div>

                    <div class="price">

                        <span class="new-price">
                            ₹${product.price}
                        </span>

                        <span class="old-price">
                            ₹${product.oldPrice}
                        </span>

                    </div>

                    <div class="product-buttons">

                        <button
                            class="add-btn"
                            data-id="${product.id}"
                        >
                            Add to Cart
                        </button>

                        <button
                            class="buy-btn"
                            data-id="${product.id}"
                        >
                            Buy Now
                        </button>

                    </div>

                </div>

            </div>

        `;

    });


    attachProductEvents();

}


/* =====================================================
   PRODUCT EVENTS
===================================================== */

function attachProductEvents() {

    document
        .querySelectorAll(".add-btn")
        .forEach(button => {

            button.addEventListener("click", function() {

                addToCart(
                    Number(this.dataset.id)
                );

            });

        });


    document
        .querySelectorAll(".buy-btn")
        .forEach(button => {

            button.addEventListener("click", function() {

                buyNow(
                    Number(this.dataset.id)
                );

            });

        });


    document
        .querySelectorAll(".wishlist-product")
        .forEach(button => {

            button.addEventListener("click", function() {

                toggleWishlist(
                    Number(this.dataset.id)
                );

            });

        });

}


/* =====================================================
   CART
===================================================== */

function addToCart(id) {

    const product =
        products.find(p => p.id === id);

    const existing =
        cart.find(item => item.id === id);


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1

        });

    }


    updateCart();

    showToast(
        product.name + " added to cart 🛒"
    );

}


function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const totalPrice =
        document.getElementById("totalPrice");


    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;


    cart.forEach(item => {

        total +=
            item.price * item.quantity;

        count += item.quantity;


        cartItems.innerHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div>

                    <h4>
                        ${item.name}
                    </h4>

                    <strong>
                        ₹${item.price}
                    </strong>

                    <div class="quantity-controls">

                        <button
                            onclick="changeQuantity(${item.id}, -1)"
                        >
                            −
                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button
                            onclick="changeQuantity(${item.id}, 1)"
                        >
                            +
                        </button>

                        <button
                            class="remove-cart"
                            onclick="removeFromCart(${item.id})"
                        >
                            🗑️
                        </button>

                    </div>

                </div>

            </div>

        `;

    });


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div style="
                text-align:center;
                padding:50px 10px;
                color:#777;
            ">

                <div style="font-size:50px;">
                    🛒
                </div>

                <h3>Your cart is empty</h3>

                <p>Add some products to continue.</p>

            </div>
        `;

    }


    cartCount.innerText = count;

    totalPrice.innerText =
        total.toLocaleString("en-IN");

}


function changeQuantity(id, amount) {

    const item =
        cart.find(item => item.id === id);

    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(item => item.id !== id);

    }


    updateCart();

}


function removeFromCart(id) {

    cart =
        cart.filter(item => item.id !== id);

    updateCart();

    showToast(
        "Product removed from cart."
    );

}


/* =====================================================
   BUY NOW
===================================================== */

function buyNow(id) {

    const product =
        products.find(p => p.id === id);


    cart = [

        {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        }

    ];


    updateCart();

    openCheckout();

}


/* =====================================================
   CART OPEN
===================================================== */

document
    .getElementById("openCart")
    .addEventListener("click", function() {

        document
            .getElementById("cartSidebar")
            .classList.add("open");

        document
            .getElementById("cartOverlay")
            .classList.add("show");

    });


function closeCart() {

    document
        .getElementById("cartSidebar")
        .classList.remove("open");

    document
        .getElementById("cartOverlay")
        .classList.remove("show");

}


document
    .getElementById("closeCart")
    .addEventListener("click", closeCart);

document
    .getElementById("cartOverlay")
    .addEventListener("click", closeCart);


/* =====================================================
   CHECKOUT
===================================================== */

function openCheckout() {

    if (cart.length === 0) {

        showToast("Your cart is empty.");

        return;
    }


    let total = 0;


    cart.forEach(item => {

        total +=
            item.price * item.quantity;

    });


    document
        .getElementById("checkoutTotal")
        .innerText =
        total.toLocaleString("en-IN");


    document
        .getElementById("checkoutName")
        .value = currentUser.name;

    document
        .getElementById("checkoutEmail")
        .value = currentUser.email;

    document
        .getElementById("checkoutPhone")
        .value = currentUser.phone;


    document
        .getElementById("checkoutModal")
        .classList.add("show");

    closeCart();

}


document
    .getElementById("checkout")
    .addEventListener("click", openCheckout);


document
    .getElementById("closeCheckout")
    .addEventListener("click", function() {

        document
            .getElementById("checkoutModal")
            .classList.remove("show");

    });


document
    .getElementById("checkoutForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const phone =
            document
                .getElementById("checkoutPhone")
                .value.trim();


        if (!/^[6-9][0-9]{9}$/.test(phone)) {

            showToast(
                "Enter a valid 10 digit phone number."
            );

            return;
        }


        document
            .getElementById("checkoutModal")
            .classList.remove("show");


        cart = [];

        updateCart();

        showToast(
            "Order placed successfully! 🎉"
        );

    });


/* =====================================================
   CATEGORY
===================================================== */

document
    .querySelectorAll(".category")
    .forEach(button => {

        button.addEventListener("click", function() {

            document
                .querySelectorAll(".category")
                .forEach(btn => {

                    btn.classList.remove("active");

                });


            this.classList.add("active");


            currentCategory =
                this.dataset.category;


            displayProducts();

        });

    });


/* =====================================================
   SEARCH
===================================================== */

document
    .getElementById("searchInput")
    .addEventListener(
        "input",
        displayProducts
    );


/* =====================================================
   SORT
===================================================== */

document
    .getElementById("sortProducts")
    .addEventListener(
        "change",
        displayProducts
    );


/* =====================================================
   WISHLIST
===================================================== */

function toggleWishlist(id) {

    const index =
        wishlist.indexOf(id);


    if (index === -1) {

        wishlist.push(id);

        showToast(
            "Added to wishlist ❤️"
        );

    } else {

        wishlist.splice(index, 1);

        showToast(
            "Removed from wishlist."
        );

    }


    displayProducts();

}


function openWishlist() {

    if (wishlist.length === 0) {

        showToast(
            "Your wishlist is empty ❤️"
        );

        return;
    }


    const first =
        products.find(
            product =>
                product.id === wishlist[0]
        );


    if (first) {

        currentCategory =
            first.category;

        displayProducts();


        document
            .getElementById("products")
            .scrollIntoView({
                behavior: "smooth"
            });

    }

}


document
    .getElementById("wishlistButton")
    .addEventListener(
        "click",
        openWishlist
    );


/* =====================================================
   DARK MODE
===================================================== */

const themeToggle =
    document.getElementById("themeToggle");


if (
    localStorage.getItem("theme") === "dark"
) {

    document.body.classList.add("dark-mode");

    themeToggle.innerText = "☀️";

}


themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");


    const isDark =
        document.body.classList.contains(
            "dark-mode"
        );


    themeToggle.innerText =
        isDark ? "☀️" : "🌙";


    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

});


/* =====================================================
   HAMBURGER MENU
===================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const mobileMenu =
    document.getElementById("mobileMenu");


/*
   Laptop-ilum mobile-ilum
   ☰ button visible aanu.
*/

menuToggle.addEventListener(
    "click",
    function(event) {

        event.stopPropagation();

        mobileMenu.classList.toggle(
            "show"
        );

    }
);


/* CLICK OUTSIDE = CLOSE */

document.addEventListener(
    "click",
    function(event) {

        if (
            !mobileMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            mobileMenu.classList.remove(
                "show"
            );

        }

    }
);


/* MENU LINKS CLOSE */

document
    .querySelectorAll(".mobile-menu a")
    .forEach(link => {

        link.addEventListener(
            "click",
            function() {

                mobileMenu.classList.remove(
                    "show"
                );

            }
        );

    });


/* MOBILE WISHLIST */

document
    .getElementById("mobileWishlist")
    .addEventListener(
        "click",
        function() {

            mobileMenu.classList.remove(
                "show"
            );

            openWishlist();

        }
    );


/* MOBILE LOGOUT */

document
    .getElementById("mobileLogout")
    .addEventListener(
        "click",
        function() {

            mobileMenu.classList.remove(
                "show"
            );

            logout();

        }
    );


/* =====================================================
   LOGOUT
===================================================== */

function logout() {

    currentUser = null;

    cart = [];

    localStorage.removeItem(
        "currentUser"
    );


    updateCart();


    shoppingPage.style.display =
        "none";

    authPage.style.display =
        "flex";

    loginSection.style.display =
        "block";

    registerSection.style.display =
        "none";


    showToast(
        "Logged out successfully."
    );

}


document
    .getElementById("mobileLogout");


/* =====================================================
   NEWSLETTER
===================================================== */

document
    .getElementById("newsletterForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            showToast(
                "Subscribed successfully! 📧"
            );

            this.reset();

        }
    );


/* =====================================================
   INITIAL LOAD
===================================================== */

displayProducts();

updateCart();


if (currentUser) {

    authPage.style.display =
        "none";

    shoppingPage.style.display =
        "block";

    document
        .getElementById("userDisplay")
        .innerText =
        "Hi, " + currentUser.name;

} else {

    authPage.style.display =
        "flex";

    shoppingPage.style.display =
        "none";

}