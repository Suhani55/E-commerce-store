let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

async function loadCart() {
  const container = document.getElementById("cart-items");
  const res = await fetch("http://localhost:5000/api/products");
  const products = await res.json();

  container.innerHTML = "";
  cart.forEach(item => {
    const product = products.find(p => p._id === item.productId);
    if (product) {
      total += product.price * item.quantity;
      container.innerHTML += `
        <div>
          <h3>${product.name}</h3>
          <p>Qty: ${item.quantity}</p>
          <p>Price: ₹${product.price * item.quantity}</p>
        </div>
      `;
    }
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}
loadCart();

document.getElementById("checkoutBtn").onclick = async () => {
  const address = document.getElementById("address").value;
  if (!address) return alert("Enter shipping address");

  const token = localStorage.getItem("token");

  // Create Razorpay order
  const res = await fetch("http://localhost:5000/api/payment/create-order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ amount: total })
  });
  const order = await res.json();

  const rzp = new Razorpay({
    key: "your_key_id", // Replace with your Razorpay key
    amount: order.amount,
    currency: order.currency,
    order_id: order.id,
    handler: async function (response) {
      // On success, place order
      await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token
        },
        body: JSON.stringify({
          products: cart,
          totalAmount: total,
          address: address
        })
      });
      alert("Order Placed Successfully!");
      localStorage.removeItem("cart");
      window.location.href = "index.html";
    }
  });

  rzp.open();
};
