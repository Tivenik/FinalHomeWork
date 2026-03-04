class Footer {
    constructor() {
        this.item = document.createElement('footer')
        this.item.classList.add('footer')
        this.item.innerHTML = `
            <footer class="footer-block">
                <div class="footer-col">
                    <h3>Навигация</h3>
                    <a href="#">Главная</a>
                    <a href="#catalog">Каталог</a>
                    <a href="#cart">Корзина</a>
                </div>

                <div class="footer-col">
                    <h3>Контакты</h3>
                    <p>ххххх@ххххх.com</p>
                </div>
            </footer>
        `
    }

    render() {
        return this.item
    }
}

export default Footer