document.addEventListener('DOMContentLoaded', () => {
    let cover_image = document.querySelector('#cover_image');
    let cover_image_h1 = document.querySelector('#cover_image h1');
    let cover_image_img = document.querySelector('#cover_image img');
    let cover_image_p = document.querySelector("#cover_image p");
    let container = document.querySelector('#container');
    //for smooth scrolling event of the cover-image
    container.addEventListener('scroll', () => {
        if (container.scrollTop > 50) {

            if (window.innerWidth >= 320 && window.innerWidth < 550) {
                cover_image.style.height = '30vw';
                cover_image.style.position = 'sticky';
                cover_image_p.style.display = 'none';
                cover_image.style.top = '0';
                cover_image.style.textAlign = "center"
                cover_image_h1.style.textAlign = "center"
                cover_image_h1.style.marginTop = '3%';
                cover_image_img.style.display = 'none';
                cover_image.style.boxShadow = '0px 20px 60px -10px rgba(0, 99, 145, 0.71)';
            }
            else if(window.innerWidth <= 770 && window.innerWidth >= 550){
                cover_image.style.height = '18vh';
                cover_image.style.position = 'sticky';
                cover_image_p.style.display = 'none';
                cover_image.style.top = '0';
                cover_image.style.textAlign = "center"
                cover_image_h1.style.textAlign = "center"
                cover_image_h1.style.marginTop = '3%';
                cover_image_img.style.display = 'none';
                cover_image.style.boxShadow = '0px 20px 60px -10px rgba(0, 99, 145, 0.71)';
            }
            else if (window.innerWidth >= 1200) {
                cover_image.style.height = '15vw';
                cover_image.style.position = 'sticky';
                cover_image.style.top = '0';
                cover_image_h1.style.marginTop = '3%';
                cover_image_img.style.display = 'none';
                cover_image.style.boxShadow = '0px 20px 60px -10px rgba(0, 99, 145, 0.71)';
            }
        } else {
            cover_image.style.height = '';
            cover_image.style.position = 'static';
            cover_image.style.top = '';
            cover_image.style.textAlign = ""
            cover_image_h1.style.textAlign = ""
            cover_image_p.style.display = '';
            cover_image_h1.style.marginTop = '';
            cover_image_img.style.display = 'block';
            cover_image.style.boxShadow = 'none';
        }
    });
    //end of the event
    //for smooth scrolling of the offer images
    let left_arrow = document.querySelector('#left_arrow');
    let right_arrow = document.querySelector('#right_arrow');
    let offer_images_width;
    let no_of_images;
    let total_images = 7;
    let carousel = document.getElementById('scrollImages');
    let offer_images_div = document.getElementById('offer_images');
    left_arrow.style.display = 'none';
    right_arrow.style.display = 'block';

    if (window.innerWidth >= 320 && window.innerWidth < 550) {
        offer_images_width = 270;
        no_of_images = 1;
    }else if(window.innerWidth >= 550 && window.innerWidth <= 770) {
        offer_images_width = 470;
        no_of_images = 1;
    }else {
        offer_images_width = 630;
        no_of_images = 2;
    }

    window.addEventListener("resize", () => {
        window.location.reload()
        if (window.innerWidth >= 320 && window.innerWidth < 550) {
            offer_images_width = 270;
            no_of_images = 1;
        }else if(window.innerWidth >= 550 && window.innerWidth <= 770) {
            offer_images_width = 470;
            no_of_images = 2;
        }else {
            offer_images_width = 630;
            no_of_images = 2;
        }
    })

    if (!offer_images_div.style.marginLeft) {
        offer_images_div.style.marginLeft = "0px";
    }


    right_arrow.addEventListener('click', () => {
        offer_images_div.style.marginLeft = parseInt(offer_images_div.style.marginLeft) - (no_of_images * offer_images_width) + 'px';
        console.log("Updated marginLeft:", offer_images_div.style.marginLeft);

        if (window.innerWidth >= 320 && window.innerWidth < 550) {
            if (parseInt(offer_images_div.style.marginLeft) <= -offer_images_width * (total_images - 1)) {
                right_arrow.style.display = 'none';
                offer_images_div.style.marginLeft = -offer_images_width * (total_images - 1) + 'px';
            }
        } else if(window.innerWidth >= 550 && window.innerWidth <= 770){
            if (parseInt(offer_images_div.style.marginLeft) <= -offer_images_width * (total_images - 1)) {
                right_arrow.style.display = 'none';
                offer_images_div.style.marginLeft = -offer_images_width * (total_images - 1) + 'px';
            }
        }else {
            if (parseInt(offer_images_div.style.marginLeft) <= -offer_images_width * (total_images - 2)) {
                right_arrow.style.display = 'none';
                offer_images_div.style.marginLeft = -offer_images_width * (total_images - 2) + 'px';
            }
        }

        left_arrow.style.display = 'block';
    });

    left_arrow.addEventListener('click', () => {
        offer_images_div.style.marginLeft = parseInt(offer_images_div.style.marginLeft) + (no_of_images * offer_images_width) + 'px';
        console.log("Updated marginLeft:", offer_images_div.style.marginLeft);

        if (parseInt(offer_images_div.style.marginLeft) >= 0) {
            left_arrow.style.display = 'none';
            offer_images_div.style.marginLeft = '0px';
        }

        right_arrow.style.display = 'block';
    });
    //end of the scrolling event
    //hambuger event start
    let hamburger = document.getElementById("hamburger");
    let nav_elements = document.getElementById("nav-elements");
    hamburger.addEventListener("click", () => {
        if (nav_elements.style.left == "-100%") {
            nav_elements.style.left = 0 + "%";
        } else {
            nav_elements.style.left = -100 + "%";
        }
    })
    //ham burger event end
    //footer


});