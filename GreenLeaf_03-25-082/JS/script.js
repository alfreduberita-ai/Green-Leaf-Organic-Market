let cart = [];

try {
    cart = JSON.parse(
        localStorage.getItem("vegetableCart")
    ) || [];
} catch (error) {
    cart = [];
}

function saveCart() {
    localStorage.setItem(
        "vegetableCart",
        JSON.stringify(cart)
    );
}

function addToCart(name, price) {

    let item = cart.find(product => product.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    displayCart();

    alert(name + " added to your shopping cart! 🛒");
}

function changeQuantity(index, amount) {

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

function removeItem(index) {

    if (!cart[index]) return;

    cart.splice(index, 1);

    saveCart();
    displayCart();
}

function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (!cartItems || !totalElement) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <img src="images/order.svg" alt="Empty shopping basket">

                <h3>Your basket is empty!</h3>

                <p>Explore our fresh products and add your favourites.</p>
            </div>
        `;

        totalElement.textContent = "AED 0.00";

        return;
    }

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const title = document.createElement("h3");
        title.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = "AED " + item.price + " each";

        const subtotalText = document.createElement("p");
        subtotalText.textContent =
            "Subtotal: AED " + subtotal.toFixed(2);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "Decrease quantity");
        decrease.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Increase quantity");
        increase.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        controls.append(decrease, quantity, increase);

        info.append(title, price, subtotalText, controls);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-btn";
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            removeItem(index);
        });

        cartItem.append(info, remove);

        cartItems.appendChild(cartItem);

    });


    totalElement.textContent = "AED " + total.toFixed(2);
}

const orderForm = document.getElementById("orderForm");

if (orderForm) {

    orderForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your shopping cart is empty! Please add products first.");
            return;
        }

        const name = document.getElementById("name").value.trim();

        const message = document.getElementById("message");

        const orderTotal = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        message.textContent =
            "Thank you, " + name +
            "! Your order worth AED " +
            orderTotal.toFixed(2) +
            " has been recorded successfully. 💚";

        message.hidden = false;

        cart = [];

        saveCart();

        displayCart();

        orderForm.reset();

        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}


displayCart();
