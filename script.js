// GET ELEMENTS
const modal = document.getElementById('productModal');
const modalTitle = document.getElementById('modalTitle');
const modalNutrition = document.getElementById('modalNutrition');
const modalIngredients = document.getElementById('modalIngredients');
const modalImage = document.getElementById('modalImage');
const modalPrice = document.getElementById('modalPrice').querySelector('span');
const addToCartBtn = document.getElementById('addToCartBtn');
const closeBtn = document.querySelector('.close-btn');

// QUICK VIEW CLICK
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const box = e.target.closest('.img-box');

    // SET MODAL CONTENT
    modalTitle.textContent = box.dataset.name;
    modalNutrition.textContent = box.dataset.nutrition;
    modalIngredients.textContent = box.dataset.ingredients;
    modalImage.src = box.querySelector('.main-img').src;

    // SET DYNAMIC PRICE
    modalPrice.textContent = box.dataset.price;

    // SHOW MODAL
    modal.style.display = 'flex';
  });
});

// ADD TO CART BUTTON CLICK
addToCartBtn.addEventListener('click', () => {
  alert("🎉 Your Order has been added to cart! 🛒");
});

// CLOSE MODAL
closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = e => { 
  if (e.target === modal) modal.style.display = 'none'; 
};


document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.querySelector("#menuToggle");
    const navbar = document.querySelector(".navbar");

    if (toggle && navbar) {
        toggle.addEventListener("click", () => {
            navbar.classList.toggle("show");
        });
    }

    // Fix dropdown on mobile
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

    dropdownToggles.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const parent = btn.closest(".dropdown");
            parent.classList.toggle("show");
        });
    });

});


