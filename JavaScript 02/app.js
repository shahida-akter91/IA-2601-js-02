/*
let turnOnButton = document.querySelector(".Turn_On");
let lightImage = document.querySelector(".light_Image");

turnOnButton.addEventListener('click', () => {
    lightImage.src="https://www.w3schools.com/js/pic_bulbon.gif";
});

let turnOffButton = document.querySelector(".Turn_Off");
turnOffButton.addEventListener('click', function() {
    lightImage.src="https://www.w3schools.com/js/pic_bulboff.gif";
});

*/


let seeMoreButton = document.querySelector(".See_More");
let seeLessButton = document.querySelector(".See_Less");
let headingText = document.querySelector(".Light_Image");

seeMoreButton.addEventListener("click", () => {
    headingText.textContent = "Web Design eto hard kno?";
});

seeLessButton.addEventListener("click", () => {
    headingText.textContent = "ki Obosta?";
});