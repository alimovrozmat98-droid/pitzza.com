const bars = document.querySelector(".bars");
const headerList = document.querySelector(".header__list");
const headerSpan = document.querySelector(".header__span");

bars.addEventListener("click", () => {
    bars.classList.toggle("active");       
    headerList.classList.toggle("active"); 
    headerSpan.classList.toggle("active"); 
});


