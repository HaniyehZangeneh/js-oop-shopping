class Display {
  constructor(parent, products) {
    this.parent = parent;
    this.products = products;
    this.parent.addEventListener("click", this);
  }
  showCartList() {
    this.toShow = [];
    this.products.forEach((product) => {
      if (!this.toShow.find((p) => p.id === product.id)) {
        this.toShow.push(product);
      }
    });
    this.parent.innerHTML = "";
    this.toShow.map((product) => {
      const qty = this.products.filter((p) => p === product).length;
      this.createCart(product, qty);
    });
    this.calculateTotalPrice();
  }
  productsImg(data) {
    const { image, alt } = data;
    const img = `
    <img src=${image} alt=${alt} />
    `;
    return img;
  }
}

export default Display;
