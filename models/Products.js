import Display from "./Display.js";

class Products extends Display {
  constructor(parent, products, cart) {
    super(parent, products);
    this.cart = cart;
  }

  showProducts() {
    this.products.map((product) => this.createCard(product));
  }

  createCard(data) {
    const cardEle = document.createElement("div");
    const imgEle = this.productsImg(data);
    const infoEle = this.productsInfo(data);
    cardEle.innerHTML = imgEle;
    cardEle.innerHTML += infoEle;
    this.parent.appendChild(cardEle);
  }

  productsInfo(data) {
    const { name, price, id } = data;
    const info = `
    <div id="products-info" >
      <h3>${name}</h3>
      <div>
        <span>$ ${price}</span>
        <button data-id=${id}>+</button>
      </div>
    </div>
    `;
    return info;
  }

  handleEvent(event) {
    if (event.target.tagName === "BUTTON") {
      const id = event.target.dataset.id;
      const productsList = this.products.find((product) => product.id === +id);
      this.cart.products.push(productsList);
      this.cart.showCartList();
    }
    console.log(this.cart);
  }
}

export default Products;
