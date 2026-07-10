// Select Gallery Images

const images = document.querySelectorAll(".gallery img");

const galleryImages = document.querySelectorAll(".gallery .image");


// Lightbox Elements

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const close = document.getElementById("close");

const prev = document.getElementById("prev");

const next = document.getElementById("next");

const counter = document.getElementById("counter");



// Filter Buttons

const filterButtons = document.querySelectorAll(".buttons button");



// Store Image Sources

let imageArray = [];


images.forEach(function(image){

    imageArray.push(image.src);

});



// Current Image Index

let currentIndex = 0;




// Update Image Counter

function updateCounter(){

    counter.innerHTML = 
    (currentIndex + 1) + " / " + imageArray.length;

}





// Open Lightbox

images.forEach(function(image,index){


    image.addEventListener("click",function(){


        lightbox.style.display="flex";


        lightboxImg.src=image.src;


        currentIndex=index;


        updateCounter();


    });


});





// Close Lightbox

close.addEventListener("click",function(){


    lightbox.style.display="none";


});






// Click Outside Image Close

lightbox.addEventListener("click",function(e){


    if(e.target !== lightboxImg){

        lightbox.style.display="none";

    }


});






// Next Button


next.addEventListener("click",function(){


    currentIndex++;


    if(currentIndex >= imageArray.length){


        currentIndex=0;


    }


    lightboxImg.src=imageArray[currentIndex];


    updateCounter();


});







// Previous Button


prev.addEventListener("click",function(){


    currentIndex--;


    if(currentIndex < 0){


        currentIndex=imageArray.length-1;


    }


    lightboxImg.src=imageArray[currentIndex];


    updateCounter();


});






// Keyboard Navigation


document.addEventListener("keydown",function(e){


    if(e.key==="ArrowRight"){


        next.click();


    }


    if(e.key==="ArrowLeft"){


        prev.click();


    }


});






// Image Filters


filterButtons.forEach(function(button){


    button.addEventListener("click",function(){


        let filterValue = button.getAttribute("data-filter");



        galleryImages.forEach(function(image){



            if(filterValue==="all"){


                image.classList.remove("hide");


            }


            else if(image.classList.contains(filterValue)){


                image.classList.remove("hide");


            }


            else{


                image.classList.add("hide");


            }



        });


    });


});
