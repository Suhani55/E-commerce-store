const token = localStorage.getItem("token");

fetch("http://localhost:5000/api/orders/my-orders", {
  headers: { Authorization: token }
})
  .then(res => res.json())
  .then(data => {
    const div = document.getElementById("user-orders");
    data.forEach(o => {
      div.innerHTML += `<div>
        <p>Total: ₹${o.totalAmount}</p>
        <p>Address: ${o.address}</p>
        <p>Status: ${o.status}</p>
        <hr>
      </div>`;
    });
  });
