const button = document.querySelector("#love-button");
const secret = document.querySelector("#secret");
button.addEventListener("click", () => {
  const willShow = secret.hidden;
  secret.hidden = !willShow;
  button.innerHTML = willShow ? 'прочитай ещё раз <span>♥</span>' : 'нажми, если скучаешь <span>♡</span>';
});
