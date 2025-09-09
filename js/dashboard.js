document.addEventListener("DOMContentLoaded", () => {
  const sidebarItems = document.querySelectorAll(".sidebar ul li");
  const sections = document.querySelectorAll(".section");
const user=document.getElementById("user")
const storedName=localStorage.getItem("username")
user.textContent=storedName
  sidebarItems.forEach((item) => {
    item.addEventListener("click", () => {
      const targetId = item.getAttribute("data-target");

      // Hide all sections
      sections.forEach((section) => section.classList.remove("active"));

      // Show the selected section
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.add("active");
      }

      // Optional: Highlight active sidebar item (if you want)
      sidebarItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
    });

    //  edit profile modal
    const editProfileBtn = document.querySelector(".editProfile-btn");
    const closeEdit = document.querySelector(".close-edit");
    const accountModal = document.querySelector(".account-modal");
    editProfileBtn.addEventListener("click", () => {
      accountModal.classList.add("show");
      console.log("seen");
    });
    closeEdit.addEventListener("click", () => {
      console.log("click");
      accountModal.classList.remove("show");
    });
  });
  function openModal(type) {
    document.getElementById("address-modal").style.display = "block";
    document.getElementById("modal-title").textContent =
      type === "edit" ? "Edit Address" : "Add Address";
  }

  function closeModal() {
    document.getElementById("address-modal").style.display = "none";
  }

  window.onclick = function (event) {
    const modal = document.getElementById("address-modal");
    if (event.target == modal) {
      modal.style.display = "none";
    }
  };

  const menuOpen = document.getElementById("menu-open");
  const menuClose = document.getElementById("menu-close");
  const sidebar = document.querySelector(".sidebar")
  const menuItems = sidebar.querySelectorAll("li");

  menuOpen.addEventListener("click", () => {
    sidebar.classList.add("show-sidebar");
    menuClose.style.display = "block";
    menuOpen.style.display = "none";
  });

  menuClose.addEventListener("click", () => {
    sidebar.classList.remove("show-sidebar");
    menuOpen.style.display = "block";
    menuClose.style.display = "none";
  });

  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      sidebar.classList.remove("show");
      const target = item.getAttribute("data-target");
      document
        .querySelectorAll(".section")
        .forEach((sec) => (sec.style.display = "none"));
      document.getElementById(target).style.display = "block";
    });
  });
});
function openAddressModal(type) {
  document.getElementById("address-modal").style.display = "block";
  document.getElementById("modal-title").textContent =
    type === "edit" ? "Edit Address" : "Add Address";
}

function closeAddressModal() {
  document.getElementById("address-modal").style.display = "none";
}

window.onclick = function (event) {
  const modal = document.getElementById("address-modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

const ordersPerPage = 2;
let currentPage = 1;

function filterOrders() {
  const status = document.getElementById("statusFilter").value;
  const cards = document.querySelectorAll(".order-card");
  cards.forEach((card) => {
    const orderStatus = card.querySelector(".status").classList[1]; // e.g. delivered
    const match = status === "all" || orderStatus === status;
    card.style.display = match ? "flex" : "none";
  });
}

function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

function paginateOrders() {
  const container = document.getElementById("orderContainer");
  const cards = Array.from(container.querySelectorAll(".order-card"));
  const pagination = document.getElementById("pagination");

  const totalPages = Math.ceil(cards.length / ordersPerPage);
  cards.forEach((card, index) => {
    card.style.display =
      index >= (currentPage - 1) * ordersPerPage &&
      index < currentPage * ordersPerPage
        ? "flex"
        : "none";
  });

  pagination.innerHTML = "";
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    btn.className = "page-btn" + (i === currentPage ? " active" : "");
    btn.onclick = () => {
      currentPage = i;
      paginateOrders();
    };
    pagination.appendChild(btn);
  }
}

document.addEventListener("DOMContentLoaded", paginateOrders);
