import { getCookie, setCookie } from "../../cookies/index.js";

class ProductCard {
  constructor(product) {
    this.product = product;
  }

  addToCart() {
    const cart = JSON.parse(getCookie('cart') || "[]");
    cart.push(this.product);
    setCookie('cart', JSON.stringify(cart));

    document.dispatchEvent(new Event('cart-updated'));
  }

  render() {
    const card = document.createElement('div');
    card.classList.add('product-card');

    card.innerHTML = `
      <a href="#product/${this.product.id}" class="product-link">
        <img src="${this.product.image}" alt="${this.product.title}">
        <h3>${this.product.title}</h3>
      </a>

      <div class="text-block">
        <p>${this.product.price} $</p>
        <button class="add-to-cart">В корзину</button>
      </div>
    `;

    card.querySelector('.add-to-cart').addEventListener('click', () => {
      this.addToCart();
    });

    return card;
  }
}

export default ProductCard;
