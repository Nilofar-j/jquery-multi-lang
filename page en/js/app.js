$("document").ready(function () {
    $("div.select-icon").click(() => {
        $("body").addClass("expanded");
        var closeBtn = $("button.close-btn");
        closeBtn.click(function () {
            $("body").removeClass("expanded");
        });
    });
    swiperSlide();
    mainCarousel();
    articleCarousel();

    let header = $(".nav-area");
    $(window).scroll(function () {
        if (window.scrollY > 50) {
            header.addClass("sticky");
        } else {
            header.removeClass("sticky");
        }
    });

    $.each($("li.nav-item"), function (index, val) {
        $(val).mouseover(function () {
            $(this).children("ul.nav_sub-menu").addClass("active");
            $(this).children("button").html('<i class="fa-solid fa-minus"></i>').css("color", "#bb0b0b");
        })
        $(val).mouseleave(function () {
            $(this).children("ul.nav_sub-menu").removeClass("active");
            $(this).children("button").html('<i class="fa-regular fa-plus"></i>').css("color", "#3b4052");
        })
    });

    $.each($("li.side_menuItem"), function (index, val) {
        $(val).click(function () {
            $(this).children("ul.side_sub-menu").slideToggle("slow");
            console.log($(this).find($("i")).toggleClass("fa-regular fa-plus").toggleClass("fa-solid fa-minus").css("color", "#333"));
        })
    });

    let mainScrollUp = $(".scrollUp");
    $(window).scroll(function () {
        if (window.scrollY > 90) {
            mainScrollUp.fadeIn("slow")
        } else {
            mainScrollUp.fadeOut("slow")
        };
    });
    mainScrollUp.click(function () {
        window.scrollTo(0, 0);
    });

    //swiper content
    const swiper = new Swiper(".swiper-container", {
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
            grabCursor: true,
        },
        pagination: {
            clickable: true,
        },
    });

    function swiperSlide() {
        var swiperButtonPrev = $(".swiper-button-prev");
        swiperButtonPrev.click(function () {
            let cart_subTitle = $("span.cart-subTitle");
            let cart_title = $("h2.cart-title");
            let cart_description = $("p.description");
            let cart_btn = $("a.cart-button");

            let newCart_subTitle = cart_subTitle.clone(true);
            cart_subTitle.before(newCart_subTitle);
            $("." + cart_subTitle.attr("class") + ":last").remove();

            let newCart_title = cart_title.clone(true);
            cart_title.before(newCart_title);
            $("." + cart_title.attr("class") + ":last").remove();

            let newCart_description = cart_description.clone(true);
            cart_description.before(newCart_description);
            $("." + cart_description.attr("class") + ":last").remove();

            let newCart_button = cart_btn.clone(true);
            cart_btn.before(newCart_button);
            $("." + cart_btn.attr("class") + ":last").remove();
        });
    };

    function mainCarousel() {
        let mainsCarousel = $('.main-carousel');
        mainsCarousel.owlCarousel({
            loop: true,
            margin: 30,
            nav: false,
            dots: true,
            mouseDrag: true,
            smartSpeed: 800,
            responsive: {
                0: {
                    items: 1
                },
                600: {
                    items: 2
                },
                1000: {
                    items: 2,
                },
                1200: {
                    items: 3,
                },
            }
        });

    };

    function articleCarousel() {
        $(".articles-carousel").owlCarousel({
            items: 1,
            margin: 30,
            loop: true,
            nav: false,
            dots: true,
            mouseDrag: true,
            smartSpeed: 800,
            responsive: {
                0: {
                    items: 1
                },
                600: {
                    items: 2
                },
                1000: {
                    items: 2
                },
                1200: {
                    items: 3
                }
            }
        });
    };
});