import Header from "./components/Header/index.js";
import Main from "./components/Main/index.js";
import Footer from "./components/Footer/index.js";
import Cart from "./components/Cart/index.js";
import ProductPage from "./components/Product/index.js";
import App from "./components/App/App.js";
import { getCookie } from "./cookies/index.js";

App.fetchProducts().then(() => {
  App.init();
  initLayout();
  renderPage();
});

const root = document.getElementById('root');

let header, footer;

function initLayout() {
  header = new Header().render();
  footer = new Footer().render();
  root.append(header, footer);
}

function renderCartWidget() {
  const cart = getCookie('cart');
  const items = cart ? JSON.parse(cart) : [];

  const totalCount = items.length;
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  const widget = document.querySelector('.cart-widget');
  if (widget) {
    widget.innerHTML = `
      <span>Товаров: ${totalCount}</span>
      <span>Сумма: ${totalPrice} $</span>
    `;
  }
}

function renderPage() {
  const oldMain = document.querySelector('main');
  if (oldMain) oldMain.remove();

  let page;
  const hash = window.location.hash;

  if (hash.startsWith('#product/')) {
    const id = parseInt(hash.split('/')[1]);
    page = new ProductPage(id).render();

  } else {
    switch (hash) {
      case '#catalog':
        page = new Main().render();
        break;

      case '#cart':
        page = new Cart().render();
        break;

      default:
        page = new Main().render();
    }
  }

  root.insertBefore(page, footer);
}

window.addEventListener('hashchange', renderPage);
document.addEventListener('cart-updated', renderCartWidget);
