document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(
    ".product-card__button, .o-button, .m-button"
  );

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      alert("Producto agregado al carrito 🐶🛒");
    });
  });
});
