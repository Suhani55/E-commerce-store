fetch("http://localhost:5000/api/products")
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("product-list");
    data.forEach(p => {
      const div = document.createElement("div");
      div.innerHTML = `
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart('${p._id}')">Add to Cart</button>
      `;
      list.appendChild(div);
    });
  });

function addToCart(productId) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find(item => item.productId === productId);
  if (existing) existing.quantity++;
  else cart.push({ productId, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}
