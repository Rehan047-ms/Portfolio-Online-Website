const mobileMenuBtn = document.getElementById("menu-button");
mobileMenuBtn.addEventListener("click", () => 
  document.getElementById("mobile-menu").classList.toggle("open")
);

let cart = [];

document.querySelectorAll(".buy-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    const card = e.target.closest(".product-card");
    const name = card.dataset.name;
    const price = parseInt(card.dataset.price);
    cart.push({ name, price });
    alert(name + " added to cart!");
    updateCartDisplay();
  });
});

const viewCartBtn = document.getElementById("view-cart");
const cartPopup = document.getElementById("cart-popup");
viewCartBtn.addEventListener("click", () => cartPopup.classList.toggle("open"));

function updateCartDisplay() {
  const cartItemsDiv = document.getElementById("cart-items");
  const cartTotalSpan = document.getElementById("cart-total");
  cartItemsDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `<span>${item.name} - ₹${item.price}</span>
                     <button class="remove-btn" data-index="${index}">X</button>`;
    cartItemsDiv.appendChild(div);
  });

  cartTotalSpan.textContent = total;

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const i = e.target.dataset.index;
      cart.splice(i, 1);
      updateCartDisplay();
    });
  });
}

document.getElementById("order-form").addEventListener("submit", e => {
  e.preventDefault();

  if (cart.length === 0) {
    alert("🛒 Your cart is empty! Please add some products.");
    return;
  }

  const name = document.getElementById("name").value;
  const total = cart.reduce((a, b) => a + b.price, 0);
  
  alert(`✅ Order placed successfully!\n\nThank you, ${name}.\nItems: ${cart.length}\nTotal: ₹${total}`);

  cart = [];
  updateCartDisplay();
  e.target.reset();
});
