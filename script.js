// 1. Scroll smoothly to Menu when "View-Menu" button is clicked
document.getElementById("view-menu-btn").addEventListener("click", function () {
  document.getElementById("menu-section").scrollIntoView({ behavior: "smooth" });
});

// 2. Shopping Cart Logic
let cart = [];

function addToCart(itemName, itemPrice) {
  const existingItem = cart.find((item) => item.name === itemName);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name: itemName, price: itemPrice, quantity: 1 });
  }

  renderCart();
}

function updateQuantity(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  renderCart();
}

function renderCart() {
  const cartContainer = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");

  if (cart.length === 0) {
    cartContainer.innerHTML = '<p class="empty_msg">Your tray is empty. Select items from the menu!</p>';
    totalElement.textContent = "₹0";
    return;
  }

  let html = "";
  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    html += `
      <div class="cart_item">
        <div>
          <strong>${item.name}</strong><br>
          <small>₹${item.price} x ${item.quantity} = ₹${itemTotal}</small>
        </div>
        <div class="qty_controls">
          <button onclick="updateQuantity(${index}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${index}, 1)">+</button>
        </div>
      </div>
    `;
  });

  cartContainer.innerHTML = html;
  totalElement.textContent = `₹${total}`;
}

// 3. Place Order & Generate Token Number
function placeOrder() {
  if (cart.length === 0) {
    alert("Please add at least one food item to your tray first!");
    return;
  }

  const slot = document.getElementById("pickup-time").value;
  const total = document.getElementById("cart-total").textContent;
  const tokenNumber = Math.floor(100 + Math.random() * 900); // Random 3-digit token

  alert(
    `Order Confirmed!\n\n` +
    `Token Number: #${tokenNumber}\n` +
    `Pickup Time: ${slot}\n` +
    `Total Paid: ${total}\n\n` +
    `Show this token at the canteen counter.`
  );

  // Clear tray after order
  cart = [];
  renderCart();
}
