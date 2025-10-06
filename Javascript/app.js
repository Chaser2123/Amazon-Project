function loadHead() {
    const header = document.querySelector('nav');
    header.innerHTML = ''; // Clear previous content

    const navigation = document.createElement('div');
    navigation.classList.add('nav');

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    navigation.innerHTML = `
        <a href="index.html">
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon Logo" style="height:40px; filter: brightness(0) invert(1);">
        </a>

        <div class="search">
            <input type="text" placeholder="Search">
            <button><i class="fa-solid fa-magnifying-glass"></i></button>
        </div>

        <a href="checkout.html">
            <i class="fa-solid fa-shopping-cart">
                ${cart.length > 0 ? `<span class="cart-count">${cart.length}</span>` : ''}
            </i>
        </a>
    `;

    header.appendChild(navigation);
}

document.addEventListener('DOMContentLoaded', () => {
    const clearBtn = document.getElementById('clear-cart');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            localStorage.removeItem('cart');
            cart.items = [];
            cart.render();
            loadHead();
        });
    }
});

document.addEventListener('DOMContentLoaded', async () => {
    loadCart();
    loadHead();

    const products = await fetchProducts();
    products.forEach(productData => {
        const product = new Product(productData);
        product.render();
    });
});



function getCartTotal() {
    return cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
}


async function fetchProducts() {
    try {
        const response = await fetch('https://www.totallyrad.dev/api/v1/products');
        const products = await response.json();
        return products;
    } catch (error) {
        console.error('Error fetching products:', error);
    }
}

class Product {
    constructor(data) {
        this.image = data.image;
        this.title = data.name;
        this.price = data.priceCents / 100;
    }

    render() {
        const productContainer = document.querySelector('main');
        const productCard = document.createElement('div');
        productCard.classList.add('item')
        productCard.innerHTML = `
        <img src="${this.image}" alt="${this.title}">
            <h3>${this.title}</h3>
            <p>$${this.price.toFixed(2)}</p>
            <div class="rating">
                <i class="fa-solid fa-star" style="color: gold;"></i>
                <i class="fa-solid fa-star" style="color: gold;"></i>
                <i class="fa-solid fa-star" style="color: gold;"></i>
                <i class="fa-solid fa-star" style="color: gold;"></i>
                <i class="fa-solid fa-star" style="color: gold;"></i>
            </div>
            <input type="number" value="1" id="${this.title}">
            <button onclick="addToCart('${this.title}', ${this.price}, document.getElementById('${this.title}').value)">Add to Cart</button>
            `;
        productContainer.appendChild(productCard);
    }

};

document.addEventListener('DOMContentLoaded', async () => {
    const products = await fetchProducts();
    products.forEach(productData => {
        const product = new Product(productData);
        product.render();
    });
});

class Cart {
    constructor() {
        this.items = [];
    }

    render() {
    const cartContainer = document.getElementById('cart');
    if (!cartContainer) return;

    cartContainer.innerHTML = '';
    this.items.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <p>${item.name} - $${item.price.toFixed(2)} x ${item.quantity}</p>
        `;
        cartContainer.appendChild(cartItem);
    });

    const total = getCartTotal();
    const totalDisplay = document.createElement('p');
    totalDisplay.classList.add('cart-total');
    totalDisplay.innerHTML = `<strong>Total: $${total.toFixed(2)}</strong>`;
    cartContainer.appendChild(totalDisplay);
}
}


    const cart = new Cart();

    class CartItem {
        constructor(name, price, quantity) {
            this.name = name;
            this.price = price;
            this.quantity = quantity;
        }
        render() {
            const cartContainer = document.getElementById('cart');
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <p>${this.name} - $${this.price.toFixed(2)} x ${this.quantity}</p>
            `;
            cartContainer.appendChild(cartItem);
        }
    }

function addToCart(name, price, quantity) {
    quantity = parseInt(quantity);
    let cartItem = new CartItem(name, price, quantity);
    cart.items.push(cartItem);
    storeCart();
    loadHead();
}


function storeCart() {
    let savedCart = localStorage.setItem('cart', JSON.stringify(cart.items));
    return savedCart;
}
function loadCart() {
    let storedCart = JSON.parse(localStorage.getItem('cart'));
    if (storedCart) {
        cart.items = [];
        storedCart.forEach(itemData => {
            let cartItem = new CartItem(itemData.name, itemData.price, itemData.quantity);
            cart.items.push(cartItem);
        });
        cart.render();
    }
}

document.getElementById('clear-cart').addEventListener('click', () => {
    localStorage.removeItem('cart');
    cart.items = [];
    cart.render();
    loadHead();
});

