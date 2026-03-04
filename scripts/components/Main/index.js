import HomePage from "../../Page/Home/index.js";
import CatalogPage from "../../Page/Catalog/index.js";
import Cart from "../Cart/index.js";
import ProductPage from "../Product/index.js";

class Main {
  constructor() {
    this.item = document.createElement('main');
    this.item.classList.add('main');
    window.addEventListener('hashchange', () => this.updateContent());
  }

  updateContent() {
    this.item.innerHTML = "";
    const hash = window.location.hash;
    let page;

    if (hash.startsWith('#product/')) {
      const id = parseInt(hash.split('/')[1]);
      page = new ProductPage(id);
    } else {
      switch (hash) {
        case '#catalog':
          page = new CatalogPage();
          break;
        case '#cart':
          page = new Cart();
          break;
        default:
          page = new HomePage();
      }
    }

    this.item.appendChild(page.render());
  }

  render() {
    this.updateContent();
    return this.item;
  }
}

export default Main;
