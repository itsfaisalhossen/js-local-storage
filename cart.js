const handleAddProduct = () => {
  const productEl = document.getElementById("product");
  const quantityEl = document.getElementById("quantity");

  const product = productEl.value;
  const quantity = parseInt(quantityEl.value);

  displayProducts(product, quantity);
  addToProductCart(product, quantity);
  productEl.value = "";
  quantityEl.value = "";

  console.log("Product Add ---->", product, quantity);
};

const getCart = () => {
  let cart = {};
  const cartJSON = localStorage.getItem("cart");
  console.log(cartJSON);
  if (cartJSON) {
    cart = JSON.parse(cartJSON);
  }

  return cart;
};

const addToProductCart = (product, quantity) => {
  const cart = getCart();
  if (cart[product]) {
    cart[product] = cart[product] + quantity;
  } else {
    cart[product] = quantity;
  }
  // cart[product] = quantity;
  console.log("Cart", cart);
  const cartJSON = JSON.stringify(cart);
  localStorage.setItem("cart", cartJSON);
};

const displayProducts = (product, quantity) => {
  const li = document.createElement("li");
  li.innerText = `${product}:${quantity}`;

  // get the ui
  const ol = document.getElementById("product-container");
  ol.appendChild(li);
};

const displayStoredProduct = () => {
  const cart = getCart();
  for (const product in cart) {
    const quantity = cart[product];
    console.log(product, quantity);
    displayProducts(product, quantity);
  }
};

displayStoredProduct();
