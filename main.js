  let btn = document.querySelector(".ham");
  let links = document.querySelector("#links");
btn.addEventListener("click", () => {
   btn.classList.toggle("active");
   links.classList.toggle("active");
  })

  links.addEventListener("click", () => {
   btn.classList.remove("active");
   links.classList.remove("active");
  })