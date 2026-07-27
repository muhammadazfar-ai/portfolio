// ================= PAGE SWITCH SYSTEM =================


function showSection(id){

    let sections = document.querySelectorAll(".page-section");


    sections.forEach(section => {

        section.classList.remove("active");

    });


    document.getElementById(id).classList.add("active");


    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}




// ================= NAVBAR SHADOW =================


window.addEventListener("scroll", function(){

    const navbar = document.querySelector("nav");


    if(window.scrollY > 50){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

});