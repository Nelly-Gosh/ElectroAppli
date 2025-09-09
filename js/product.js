// nav bar js 


document.addEventListener("DOMContentLoaded", function () {
  // Search bar toggle functionality
  const searchToggle = document.querySelector(".search-toggle");
  const searchBar = document.querySelector(".search-bar");

  searchToggle.addEventListener("click", function () {
    searchBar.classList.toggle("hidden");
  });

  // Shopping cart variables
  let cart = [];
  let cartCount = 0;
  let cartTotal = 0;

  const cartIcon = document.querySelector(".cart-icon .count");
  const totalPriceDisplay = document.getElementById("totalPrice");
  const cartItemsContainer = document.querySelector(".cart-item");

  // Function to update the cart count and total price
  function updateCart() {
    cartIcon.textContent = cartCount;
    totalPriceDisplay.textContent = cartTotal.toFixed(2);
  }

  // Function to add items to the cart and display in the cart section
  const addItemToCart = (product) => {
    // Check if the product is already in the cart
    const existingProduct = cart.find((item) => item.name === product.name);
    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      product.quantity = 1;
      cart.push(product);
    }

    cartCount++;
    cartTotal += product.price;

    renderCartItems();
    updateCart();
  };

  // Function to render cart items in the shopping cart section
  function renderCartItems() {
    cartItemsContainer.innerHTML = ""; // Clear current items

    cart.forEach((item) => {
      cartItemsContainer.innerHTML += `
        <div class="items">
          <img src="${item.image}" alt="${item.name}" />
          <p>${item.name}</p>
          <p>Price: $${item.price.toFixed(2)}</p>
          <div class="icons">
            <button class="circle plus" data-name="${item.name}">
              <i class="fa fa-plus"></i>
            </button>
            <span>${item.quantity}</span>
            <button class="circle minus" data-name="${item.name}">
              <i class="fa fa-minus"></i>
            </button>
          </div>
          <button class="trash" data-name="${item.name}">
            <i class="fa fa-trash"></i>
          </button>
        </div> <br>
      `;
    });

    document.querySelectorAll(".plus").forEach((button) => {
      button.addEventListener("click", function () {
        const productName = this.getAttribute("data-name");
        const product = cart.find((item) => item.name === productName);
        product.quantity++;
        cartCount++;
        cartTotal += product.price;
        updateCart();
        renderCartItems();
      });
    });

    document.querySelectorAll(".minus").forEach((button) => {
      button.addEventListener("click", function () {
        const productName = this.getAttribute("data-name");
        const product = cart.find((item) => item.name === productName);
        if (product.quantity > 1) {
          product.quantity--;
          cartCount--;
          cartTotal -= product.price;
        } else {
          cart = cart.filter((item) => item.name !== productName);
          cartCount--;
          cartTotal -= product.price;
        }
        updateCart();
        renderCartItems();
      });
    });

    document.querySelectorAll(".trash").forEach((button) => {
      button.addEventListener("click", function () {
        const productName = this.getAttribute("data-name");
        const product = cart.find((item) => item.name === productName);
        cartCount -= product.quantity;
        cartTotal -= product.price * product.quantity;
        cart = cart.filter((item) => item.name !== productName);
        updateCart();
        renderCartItems();
      });
    });
  }
});