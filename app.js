import Cart from "./models/Cart.js";
import Products from "./models/Products.js";
import fetchData from "./utils/fetchData.js";

const productsNode = document.getElementById("products");
const cartListNode = document.getElementById("cart-list");
const totalPriceNode = document
  .getElementById("total-price")
  .querySelector("span");

const render = async () => {
  const productsData = await fetchData();
  const cartInstance = new Cart(cartListNode, totalPriceNode);
  const productsInstance = new Products(
    productsNode,
    productsData,
    cartInstance
  );
  productsInstance.showProducts();

  console.log(productsInstance);
  console.log(cartInstance);
};

window.addEventListener("DOMContentLoaded", render);
