class Home {
  render() {
    const div = document.createElement('div');
    div.classList.add('content-page');
    div.textContent = "Главная страница";
    return div;
  }
}
export default Home;
