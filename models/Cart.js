import Display from "./Display.js";

class Cart extends Display {
  constructor(parent, price) {
    super(parent);
    this.price = price;
    this.products = [];
    this.toShow = [];
  }

  createCart(data, qty) {
    const cartEle = document.createElement("div");
    const imgEle = this.productsImg(data);
    const infoEle = this.productsInfo(data);
    const controEle = this.productsControl(data, qty);
    cartEle.innerHTML = imgEle;
    cartEle.innerHTML += infoEle;
    cartEle.innerHTML += controEle;
    this.parent.appendChild(cartEle);
  }

  productsInfo(data) {
    const { name, price } = data;
    const info = `
    <div id="cart-info">
      <h3>${name}</h3>
      <span>$ ${price}</span>
    </div>
    `;
    return info;
  }

  productsControl(data, qty) {
    const { id } = data;
    const control = `
    <div id="cart-control" >
      <div>
        <button class="minus" data-id=${id} > -</button>
        <button>${qty}</button>
        <button class="plus" data-id=${id} >+</button>
      </div>
        <button data-id=${id} >Remove</button>
    </div>
    `;
    return control;
  }
  handleEvent(event) {
    const tagName = event.target.tagName;
    const id = event.target.dataset.id;
    const type = event.target.innerText;
    if (!tagName === "BUTTON") return;
    switch (type) {
      case "+":
        this.increase(id);
        break;
      case "-":
        this.decrease(id);
        break;
      case "Remove":
        this.remove(id);
        break;
    }
  }
  increase(id) {
    const increaseProducts = this.products.find((p) => p.id === +id);
    this.products.push(increaseProducts);
    this.showCartList();
  }
  decrease(id) {
    const decreaseProducts = this.products.findIndex((p) => p.id === +id);
    this.products.splice(decreaseProducts, 1);
    this.showCartList();
  }
  remove(id) {
    const removeProduct = this.products.filter((p) => p.id !== +id);
    this.products = removeProduct;
    this.showCartList();
  }
  calculateTotalPrice() {
    const total = this.products.reduce((pre, cur) => {
      return (pre += cur.price);
    }, 0);
    this.price.innerText = "$ " + total;
  }
}

export default Cart;
