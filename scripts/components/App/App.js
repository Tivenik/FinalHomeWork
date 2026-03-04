export class App {
    constructor() {
        this.element = document.createElement('div');
        this.element.classList.add('app');
    }

    initHead() {
        const meta = document.createElement('meta');
        meta.setAttribute('charset', 'UTF-8');
        document.head.append(meta);

        const title = document.createElement('title');
        title.textContent = 'My Shop';
        document.head.append(title);

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'css/style.css';
        document.head.append(link);
    }

    async fetchProducts() {
        const saved = localStorage.getItem('products');

        if (saved) {
            return JSON.parse(saved);
        }

        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();

        localStorage.setItem('products', JSON.stringify(data));
        return data;
    }

    mount() {
        document.body.appendChild(this.element);
    }

    init() {
        this.initHead();
        this.mount();
    }
}

export default new App();
