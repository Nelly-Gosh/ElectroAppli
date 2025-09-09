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

// Example: Add event listener for 'Add to Cart' buttons
document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    alert("Product added to cart!");
  });
});

let currentIndex = 0;
const itemsPerSlide = 4; // Number of items to display at once

// Fetch the product data from the JSON file
fetch("products.json")
  .then((response) => response.json())
  .then((data) => {
    const categories = document.querySelectorAll(".category");

    const updateCategories = (index) => {
      categories.forEach((category, i) => {
        const product = data[(index * itemsPerSlide + i) % data.length];
        const img = category.querySelector("img");
        const title = category.querySelector("h3");

        if (product) {
          img.src = `./images/${product.image}`;
          title.textContent = product.name;
        }
      });
    };

    updateCategories(currentIndex);

    document.querySelector(".right").addEventListener("click", () => {
      currentIndex++;
      updateCategories(currentIndex);
    });

    document.querySelector(".left").addEventListener("click", () => {
      currentIndex--;
      if (currentIndex < 0) {
        currentIndex = Math.ceil(data.length / itemsPerSlide) - 1;
      }
      updateCategories(currentIndex);
    });

    // Filter functionality
    document.addEventListener("DOMContentLoaded", () => {
      const filterLinks = document.querySelectorAll(".filter");

      // Function to display filtered products
      const displayProducts = (filteredProducts) => {
        document.querySelectorAll(".product-card").forEach((card) => {
          const productName = card.querySelector("h3").textContent;
          const productCategory = card.getAttribute("data-category");

          const matchesFilter =
            filteredProducts.find(
              (product) =>
                product.name === productName &&
                product.category === productCategory
            ) !== undefined;

          card.style.display = matchesFilter ? "block" : "none";
        });
      };

      // Filter links event listeners
      filterLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
          event.preventDefault();
          const category = link.getAttribute("data-category");

          filterLinks.forEach((l) => l.classList.remove("active"));
          link.classList.add("active");

          const filteredProducts =
            category === "all"
              ? data
              : data.filter((product) => product.category === category);

          displayProducts(filteredProducts);
        });
      });

      // Initially display all products
      displayProducts(data);

      // Toggle the search input visibility when the search icon is clicked
      document.querySelector(".search-toggle").addEventListener("click", () => {
        document.querySelector(".search-bar").classList.toggle("hidden");
      });

      // Handle the search button functionality
      document.getElementById("search-btn").addEventListener("click", () => {
        const query = document
          .getElementById("search-input")
          .value.toLowerCase();
        document.querySelectorAll(".product-card").forEach((card) => {
          const productName = card
            .querySelector("h3")
            .textContent.toLowerCase();
          card.style.display = productName.includes(query) ? "block" : "none";
        });
      });
    });
  });

// Redirect to the products page on CTA button click
const viewBtn = document.querySelector(".cta");
viewBtn.addEventListener("click", () => {
  window.location.href = "products.html";
});
