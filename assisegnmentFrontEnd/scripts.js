const navlink = document.querySelectorAll(".nav-open .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
     // Toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu");
});
// close manu when the close button is click
menuCloseButton.addEventListener("click", () => menuOpenButton.click());

// close manu when the nav link is click
navlink.forEach(link => {
    link.addEventListener("click", () =>  menuOpenButton.click());
 }

 )

