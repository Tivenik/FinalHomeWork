import { getCookie, setCookie } from "../../cookies/index.js";

class Cart {
    constructor() {
        this.item = document.createElement('main');
        this.item.classList.add('cart-page');
    }

    getCartItems() {
        const cart = getCookie('cart');
        return cart ? JSON.parse(cart) : [];
    }

    updateWidget() {
        const event = new Event('cart-updated');
        document.dispatchEvent(event);
    }

    removeItem(index) {
        const items = this.getCartItems();
        items.splice(index, 1);
        setCookie('cart', JSON.stringify(items));

        this.render();
        this.updateWidget();
    }

    makeOrder() {
        setCookie('cart', JSON.stringify([]));
        this.render();                         
        this.updateWidget();                   

        alert("Заказ оформлен!");
    }

    render() {
        this.item.innerHTML = "";

        const items = this.getCartItems();
        const container = document.createElement('div');
        container.classList.add('cart-items');

        if (items.length === 0) {
            container.textContent = "Корзина пуста";
        } else {
            items.forEach((product, index) => {
                const div = document.createElement('div');
                div.classList.add('cart-item');

                div.innerHTML = `
                    <h3>${product.title}</h3>
                    <p>${product.price} $</p>
                    <button class="remove-btn">Удалить</button>
                `;

                div.querySelector('.remove-btn').addEventListener('click', () => {
                    this.removeItem(index);
                });

                container.appendChild(div);
            });

            const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

            const summary = document.createElement('div');
            summary.classList.add('cart-summary');
            summary.innerHTML = `
                <strong>Итого: ${totalPrice} $</strong>
                <button class="order-btn">Заказать</button>
            `;

            summary.querySelector('.order-btn').addEventListener('click', () => {
                this.makeOrder();
            });

            container.appendChild(summary);
        }

        this.item.appendChild(container);
        return this.item;
    }
}

export default Cart;
