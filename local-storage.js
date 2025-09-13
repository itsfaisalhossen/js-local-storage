const addNumberToLS = () => {
  const number = Math.ceil(Math.random() * 100);
  console.log(number);
  localStorage.setItem("number", number);
};

const setObjToLS = () => {
  const customer = { name: "MH Faisal", product: 3, price: 75 };
  console.log(customer);
  const customerJSON = JSON.stringify(customer);
  localStorage.setItem("customer", customerJSON);
  console.log(customerJSON);
};

const readObjToLS = () => {
  const customerJSON = localStorage.getItem("customer");
  const customer = JSON.parse(customerJSON);
  console.log(customerJSON);
  console.log(customer);
};

const getNumerFromLS = () => {
  const number = localStorage.getItem("number");
  console.log("from seved local storage", number);
};
