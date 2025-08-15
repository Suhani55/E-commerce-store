const token = localStorage.getItem("token");

// Fetch all products
fetch("http://localhost:5000/api/products", {
  headers: { Authorization: token }
})
  .then(res => res.json())
  .then(data => {
    const div = document.getElementById("admin-products");
    data.forEach(p => {
      div.innerHTML += `<p>${p.name} - ₹${p.price}</p>`;
    });
  });

// Fetch all orders
fetch("http://localhost:5000/api/orders", {
  headers: { Authorization: token }
})
  .then(res => res.json())
  .then(data => {
    const div = document.getElementById("admin-orders");
    data.forEach(o => {
      div.innerHTML += `<p>User: ${o.userId} | Total: ₹${o.totalAmount} | Status: ${o.status}</p>`;
    });
  });
document.getElementById("product-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);

  const res = await fetch("http://localhost:5000/api/products", {
    method: "POST",
    headers: {
      Authorization: localStorage.getItem("token")
    },
    body: formData
  });

  const data = await res.json();
  alert("Product added!");
  form.reset();
});
