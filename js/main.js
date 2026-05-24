// REVEAL ANIMATION

window.addEventListener('scroll', reveal);

function reveal(){

    let reveals = document.querySelectorAll('.reveal');

    for(let i = 0; i < reveals.length; i++){

        let windowHeight = window.innerHeight;

        let revealTop = reveals[i].getBoundingClientRect().top;

        let revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){

            reveals[i].classList.add('active');

        }

    }

}

// NAVBAR EFFECT

window.addEventListener('scroll', function(){

    const navbar = document.querySelector('.custom-navbar');

    navbar.classList.toggle('scrolled', window.scrollY > 50);

});