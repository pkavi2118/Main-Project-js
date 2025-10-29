const books = [
    { title: "HTML Basics", author: "John", price: 300 },
    { title: "CSS Design", author: "Anna", price: 400 },
    { title: "JS Mastery", author: "Max", price: 500 }
];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const bookDiv = document.getElementById("books");
const cartList = document.getElementById("cart");
const search = document.getElementById("search");

function display(list = books) {
    bookDiv.innerHTML = "";
    list.forEach((b, i) => {
        bookDiv.innerHTML += `
      <div class="book">
        <h4>${b.title}</h4>
        <p>${b.author}</p>
        <p>₹${b.price}</p>
        <button onclick="addToCart(${i})">Add</button>
      </div>`;
    });
}
function addToCart(i) {
    cart.push(books[i]);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}
function showCart() {
    cartList.innerHTML = "";
    cart.forEach(c => {
        cartList.innerHTML += <li>${c.title} - ₹${c.price}</li>;
    });
}
search.addEventListener("input", e => {
    const val = e.target.value.toLowerCase();
    display(books.filter(b => b.title.toLowerCase().includes(val)));
});
display();
showCart();
