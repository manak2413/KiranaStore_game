/* ============================================================
   SHOP DATA: kapde, daam, level. Yahin se naya item jodo.
   price = coins (0 = free)
   ============================================================ */
window.MANAK_SHOP = {
  HELPER_PRICE: 50000,
  shirt: [
    { id: "classic", name: "Purani Shirt 39", price: 0, look: { shirt: "#6a392d", yoke: "#244fb3", number: true } },
    { id: "orange",  name: "Orange Polo",     price: 0, look: { shirt: "#f5781f", yoke: "#f5781f", collar: "#6b2fb0" } },
    { id: "royal",   name: "Royal Blue",      price: 3000,  look: { shirt: "#1e56d6", yoke: "#1e56d6", collar: "#ffffff" } },
    { id: "emerald", name: "Emerald Green",   price: 5000,  look: { shirt: "#0f9d6a", yoke: "#0b7a52", collar: "#fff2a8" } },
    { id: "sports",  name: "Sports Red 10",   price: 8000,  look: { shirt: "#d9202e", yoke: "#ffffff", number: true, num: "10" } },
    { id: "pink",    name: "Pink Style",      price: 10000, look: { shirt: "#ec4f93", yoke: "#ec4f93", collar: "#3a1a5c" } },
    { id: "black",   name: "Black Gold",      price: 15000, look: { shirt: "#1b1b22", yoke: "#e8b52c", collar: "#ffd23f" } },
    { id: "king",    name: "Royal Sherwani",  price: 30000, look: { shirt: "#5b1f8f", yoke: "#d9a520", collar: "#ffd966", long: "#5b1f8f" } },
  ],
  pant: [
    { id: "sky",    name: "Purani Jeans", price: 0, look: { pants: "#74abe8", hem: "#4e86c8" } },
    { id: "dark",   name: "Dark Jeans",   price: 0, look: { pants: "#2f5fa8", hem: "#28528f" } },
    { id: "black",  name: "Black Pant",   price: 3000,  look: { pants: "#23232c", hem: "#111116" } },
    { id: "khaki",  name: "Khaki Cargo",  price: 4000,  look: { pants: "#b59a63", hem: "#8f7747" } },
    { id: "maroon", name: "Maroon Pant",  price: 6000,  look: { pants: "#7a2335", hem: "#561624" } },
    { id: "white",  name: "White Pant",   price: 12000, look: { pants: "#eeeae0", hem: "#cfc8b6" } },
  ],
  shoe: [
    { id: "white", name: "Safed Shoes", price: 0, look: { shoe: "#f4f4f4" } },
    { id: "black", name: "Black Shoes", price: 2000,  look: { shoe: "#1d1d22" } },
    { id: "blue",  name: "Blue Runner", price: 3000,  look: { shoe: "#2f7bff" } },
    { id: "red",   name: "Red Sneaker", price: 5000,  look: { shoe: "#e5372d" } },
    { id: "gold",  name: "Golden Shoes", price: 20000, look: { shoe: "#f2bc1c" } },
  ],
  base: { skin: "#eeab80", hair: "#17110f", face: true },
  init(state) {
    state.own = Object.assign({ shirt: ["classic", "orange"], pant: ["sky", "dark"], shoe: ["white"] }, state.own);
    state.wear = Object.assign({ shirt: "classic", pant: "sky", shoe: "white" }, state.wear);
  },
  look(wear) {
    const pick = (k) => (this[k].find((i) => i.id === wear[k]) || this[k][0]).look;
    return Object.assign({}, this.base, pick("shirt"), pick("pant"), pick("shoe"));
  },
};
