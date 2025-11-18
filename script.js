// SAMPLE PRODUCTS (you can add real images later)
const products = [
    {
        name: "Pink Frock",
        price: 499,
        img: "https://via.placeholder.com/300x400.png?text=Pink+Frock"
    },
    {
        name: "Trendy Top",
        price: 299,
        img: "https://via.placeholder.com/300x400.png?text=Girls+Top"
    },
    {
        name: "Floral Dress",
        price: 699,
        img: "https://via.placeholder.com/300x400.png?text=Floral+Dress"
    },
    {
        name: "Casual T-shirt",
        price: 249,
        img: "https://via.placeholder.com/300x400.png?text=T-shirt"
    }
];

let container = document.getElementById("product-list");

products.forEach((p) => {
    container.innerHTML += `
        <div class="card">
            <img src="${p.img}" />
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="order('${p.name}', ${p.price})">Order on WhatsApp</button>
        </div>
    `;
});

function order(name, price) {
    let msg = `Hello, I want to buy:\n\n${name}\nPrice: ₹${price}`;
    let whatsapp = `https://wa.me/91YOUR_NUMBER?text=${encodeURIComponent(msg)}`;
    window.open(whatsapp, "_blank");
}
