// nav bar js
const navbarLinks = document.getElementById("navbar-links");
const closeIcon = document.getElementById("close");
const barIcon = document.getElementById("bars");

barIcon.addEventListener("click", () => {
  navbarLinks.classList.add("active");
  barIcon.style.display = "none";
  closeIcon.style.display = "flex";
});

closeIcon.addEventListener("click", () => {
  navbarLinks.classList.remove("active");
  closeIcon.style.display = "none";
  barIcon.style.display = "flex";
});

// Fetch and display products
fetch("products.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  })
  .then((data) => {
    let productContainer = document.getElementById("product-list");
    const searchInput = document.getElementById("search-input");
    const prevButton = document.querySelector(".prev");
    const nextButton = document.querySelector(".next");

    let currentPage = 1;
    const itemsPerPage = 12;

    // Function to calculate paginated products
    const getPaginatedProducts = (products, page) => {
      const startIndex = (page - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      return products.slice(startIndex, endIndex);
    };

    // Function to display products
    const displayProducts = (products) => {
      productContainer.innerHTML = ""; // Clear current products
      const paginatedProducts = getPaginatedProducts(products, currentPage);

      paginatedProducts.forEach((product) => {
        let ratingStars = "";
        for (let i = 1; i <= 5; i++) {
          ratingStars += `<i class="fa fa-star ${
            i <= product.rating ? "filled" : ""
          }"></i>`;
        }

        let productCard = `
          <div class="product-card">
              <img src="images/${product.image}" alt="${product.name}">
              <h3>${product.name}</h3>
              <p>Price: $${product.price}</p>
              <p>Rating: ${ratingStars}</p>
             <div class="add-container">
                 <button class="add-to-cart" data-name="${product.name}" data-price="${product.price}" data-image="images/${product.image}">Add to Cart</button>
                 <i class="fa fa-heart wishIcon"></i>
              </div>
          </div>
        `;
        productContainer.innerHTML += productCard;
      });

      updatePaginationButtons(products.length);
    };

    // Update pagination button state
    const updatePaginationButtons = (totalItems) => {
      const totalPages = Math.ceil(totalItems / itemsPerPage);

      prevButton.disabled = currentPage === 1;
      nextButton.disabled = currentPage === totalPages;
    };

    // Display all products initially
    displayProducts(data);

    // Pagination button event listeners
    prevButton.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        displayProducts(data);
      }
    });

    nextButton.addEventListener("click", () => {
      const totalPages = Math.ceil(data.length / itemsPerPage);
      if (currentPage < totalPages) {
        currentPage++;
        displayProducts(data);
      }
    });

    // Filter functionality for sidebar categories
    const filterLinks = document.querySelectorAll(".filter");
    filterLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();

        const category = event.target.getAttribute("data-category");
        if (category === "All") {
          currentPage = 1;
          displayProducts(data);
        } else {
          const filteredProducts = data.filter(
            (product) => product.category === category
          );
          currentPage = 1;
          displayProducts(filteredProducts);
        }
      });
    });

    // Search functionality
    searchInput.addEventListener("input", (event) => {
      const searchText = event.target.value.toLowerCase();
      const filteredProducts = data.filter(
        (product) =>
          product.name.toLowerCase().includes(searchText) ||
          product.category.toLowerCase().includes(searchText)
      );
      currentPage = 1;
      displayProducts(filteredProducts);
    });

    // Add to cart listeners
    const updateCartListeners = () => {
      const addToCartButtons = document.querySelectorAll(".add-to-cart");
      const cartCountElement = document.querySelector(".count");

      addToCartButtons.forEach((button) => {
        button.addEventListener("click", () => {
          let currentCount = parseInt(cartCountElement.textContent);
          cartCountElement.textContent = currentCount + 1;
        });
      });
    };

    // ✅ Event delegation for wishlist (no need to reattach)
    // ✅ Event delegation for wishlist (updates navbar count)
    productContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("wishIcon")) {
        console.log("wish icon clicked!");
        e.target.classList.toggle("active-wish");

        // Update wishlist count in navbar
        const wishCountElement = document.querySelector(".heart-icon .count");
        let currentCount = parseInt(wishCountElement.textContent);

        if (e.target.classList.contains("active-wish")) {
          wishCountElement.textContent = currentCount + 1;
          e.target.style.color = "#ff4500"; // highlight active heart
        } else {
          wishCountElement.textContent = Math.max(0, currentCount - 1);
          e.target.style.color = ""; // reset color when removed
        }
      }
    });

    // Initial cart listener setup
    updateCartListeners();

    // Re-apply cart listeners after re-render
    const observer = new MutationObserver(() => {
      updateCartListeners();
    });
    observer.observe(productContainer, { childList: true });
  })
  .catch((err) => {
    console.error(err);
    let productContainer = document.getElementById("product-list");
    productContainer.innerHTML = `<p>Error fetching products: ${err.message}</p>`;
  });

document.addEventListener("DOMContentLoaded", () => {
  const cartIcon = document.getElementById("cart-icon");
  const cartSection = document.querySelector(".cart-section");
  const closeCart = document.getElementById("close-cart");

  // Show cart preview on hover
  cartIcon.addEventListener("mouseenter", () => {
    cartSection.classList.add("show");
  });

  // Hide cart preview when close icon clicked
  closeCart.addEventListener("click", () => {
    console.log("cart closed");
    cartSection.classList.remove("show");
  });

  // (optional) Hide cart preview when mouse leaves the cart
  cartSection.addEventListener("mouseleave", () => {
    cartSection.classList.remove("show");
  });

  const themeToggle = document.getElementById("theme-toggle");

  // Check and apply the saved theme from localStorage
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    document.body.classList.toggle("light-mode", savedTheme === "light");
    themeToggle.checked = savedTheme === "light";
  }

  // Add event listener for the toggle
  themeToggle.addEventListener("change", () => {
    if (themeToggle.checked) {
      document.body.classList.add("light-mode");
      localStorage.setItem("theme", "light");
    } else {
      document.body.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
    }
  });
});
