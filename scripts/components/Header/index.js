import { getCookie } from "../../cookies/index.js";

class Header {
  constructor() {
    this.item = document.createElement('header');
    this.item.classList.add('header');

    this.buildStructure();
    this.renderCartWidget();

    document.addEventListener('cart-updated', () => this.renderCartWidget());
  }

  buildStructure() {
    const wrapper = document.createElement('div');
    wrapper.classList.add('header-left');

    const logo = document.createElement('div');
    logo.classList.add('logo');
    logo.innerHTML = `
      <a href="#">
        <img src="https://placehold.co/50" alt="logo">
      </a>
    `;

    const nav = document.createElement('nav');
    nav.innerHTML = `
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#catalog">Catalog</a></li>
        <li><a href="#cart">Cart</a></li>
      </ul>
    `;

    wrapper.append(logo, nav);

    const cartWidget = document.createElement('div');
    cartWidget.classList.add('cart-widget');

    this.item.append(wrapper, cartWidget);
  }

  renderCartWidget() {
    const cart = getCookie('cart');
    const items = cart ? JSON.parse(cart) : [];

    const totalCount = items.length;
    const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

    const widget = this.item.querySelector('.cart-widget');
    widget.innerHTML = `
      <span>Товаров: ${totalCount}</span>
      <span>Сумма: ${totalPrice} $</span>
    `;
  }

  render() {
    return this.item;
  }
}

export default Header;
