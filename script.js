<script>

function showSection(id){

    let sections=document.querySelectorAll(".page-section");

    sections.forEach(section=>{
        section.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    document.querySelector(".nav-links").classList.remove("active");

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}

function toggleMenu(){

    document.querySelector(".nav-links").classList.toggle("active");

}

</script>