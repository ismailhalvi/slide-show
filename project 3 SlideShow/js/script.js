let img = document.getElementById("img");
let images = ["images/images (9).jpg","images/b4de7874f8a80d04d5159537b4071d8d.jpg","images/20482.9702x-1.png", ];
let i = 0;




function slideShow() {

img.setAttribute("src", images[i]);

setTimeout(slideShow , 2000);

i++;

if(i == images.length) {
    i = 0;
}




};
slideShow();
  