function addToCart() {
    const cartMessage = document.getElementById("cart-message");
    cartMessage.textContent = "Item added to cart!";
    cartMessage.style.color = "green";

    // Hide after 2 seconds
    setTimeout(() => {
        cartMessage.textContent = "";
    }, 2000);
}
