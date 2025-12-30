$(document).ready(function () {
    console.log("Portfolio ready!");

    // Typed.js Initialization
    if ($('#typed-text').length) {
        var typed = new Typed('#typed-text', {
            strings: ['UI/UX Developer', 'UI Designer', 'Frontend Engineer'],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true
        });
    }

    // Initialize AOS Animation
    AOS.init({
        once: true, // whether animation should happen only once - while scrolling down
        offset: 100, // offset (in px) from the original trigger point
    });

    // Smooth scrolling for anchor links (optional if CSS scroll-behavior is not enough or for more control)
    $('a[href^="#"]').on('click', function (event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70 // Adjust for fixed navbar
            }, 800);

            // Collapse navbar on mobile after click
            $('.navbar-collapse').collapse('hide');
        }
    });

    // Navbar background change on scroll
    $(window).scroll(function () {
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });
});
