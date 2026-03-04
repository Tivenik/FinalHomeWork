import ProductCard from "../../components/ProductCard/index.js";

class CatalogPage {
  getProducts() {
    const data = localStorage.getItem('products');
    return data ? JSON.parse(data) : [];
  }

  render() {
    const container = document.createElement('div');
    container.classList.add('products');

    const products = this.getProducts();
    products.forEach(product => {
      const card = new ProductCard(product).render();
      container.appendChild(card);
    });

    return container;
  }
}
export default CatalogPage;
