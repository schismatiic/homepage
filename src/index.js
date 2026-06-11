import "./styles.css";
const card_img__container = document.querySelectorAll(
  ".card__image__container",
);
const randomRGB = () => {
  const random = Math.round(Math.random() * 100 * (64 / 25));
  return random;
};
card_img__container.forEach((container, index) => {
  container.textContent = "Screenshot of the project";
  container.style.backgroundColor = `rgb(${randomRGB()},${randomRGB()},${randomRGB()})`;
});
