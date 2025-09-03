let acc = document.getElementsByClassName("accordion");

for (i = 0; i < acc.length; i++) {
  console.log(i);
  acc[i].addEventListener("click", function () {
    this.classList.toggle("active");

    let text = this.nextElementSibling;
    if (text.style.display === "block") {
      text.style.display = "none";
    } else {
      text.style.display = "block";
    }
  });
}

// acc.forEach((element) => {
//   console.log(element);
// });
