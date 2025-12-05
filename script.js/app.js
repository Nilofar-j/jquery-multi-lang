$(document).ready(function () {
    $("#header").load("pages/header.html", function () {
        initHeaderScripts();
        initLanguageSwitch();
    });

    $("#footer").load("pages/footer.html");

    let translations = {};
    let currentLang = localStorage.getItem("lang") || "fa";

    $.getJSON("translations.json", function (data) {
        translations = data;
        updateTexts(currentLang);
        updateFlag(currentLang);
        $(".swiper-slide .cart-content").css("visibility", "visible");
    });

    function updateTexts(lang) {
        $("[data-key]").each(function () {
            let key = $(this).data("key");
            if (translations[lang] && translations[lang][key]) {
                $(this).html(translations[lang][key]);
            }
        });
    };

    function updateFlag(lang) {
        if (lang === "fa") {
            $("#flag-desktop, #flag-mobile").attr("src", "https://yektashimi.com/assets/images/en.png");
            $(".searchForm_input").attr("placeholder", "جستجو");
        } else {
            $("#flag-desktop, #flag-mobile").attr("src", "https://yektashimi.com/assets/images/fa.png");
            $(".searchForm_input").attr("placeholder", "Search");
        };
    };

    function initLanguageSwitch() {
        $("#flag-desktop, #flag-mobile").off("click").on("click", function () {
            currentLang = currentLang === "fa" ? "en" : "fa";
            localStorage.setItem("lang", currentLang);
            location.reload();
        });
    };

    function initHeaderScripts() {
        // sticky header
        let header = $(".nav-area");
        $(window).scroll(function () {
            if ($(this).scrollTop() > 50) {
                header.addClass("sticky");
            } else {
                header.removeClass("sticky");
            }
        });

        // mobile sub-menu
        $.each($("li.side_menuItem"), function (index, val) {
            $(val).click(function () {
                $(this).children("ul.side_sub-menu").slideToggle("slow");
                console.log($(this).find($("i")).toggleClass("fa-regular fa-plus").toggleClass("fa-solid fa-minus").css("color", "#333"));
            })
        });

        // desktop hover menu
        $("li.nav-item").hover(
            function () {
                $(this).children("ul.nav_sub-menu").addClass("active");
                $(this).children("button").html('<i class="fa-solid fa-minus"></i>').css("color", "#bb0b0b");
            },
            function () {
                $(this).children("ul.nav_sub-menu").removeClass("active");
                $(this).children("button").html('<i class="fa-regular fa-plus"></i>').css("color", "#3b4052");
            }
        );

        // mobile menu
        $("div.select-icon").click(function () {
            $("body").addClass("expanded");
        });

        $("button.close-btn").click(function () {
            $("body").removeClass("expanded");
        });
    };

    let mainScrollUp = $(".scrollUp");
    $(window).scroll(function () {
        if ($(this).scrollTop() > 90) {
            mainScrollUp.fadeIn("slow");
        } else {
            mainScrollUp.fadeOut("slow");
        }
    });

    mainScrollUp.click(function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const swiper = new Swiper(".swiper-container", {
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        pagination: { clickable: true },
    });
    function swiperSlide() {
        $(".swiper-button-prev").click(function () {

            let elements = [
                { selector: "span.cart-subTitle" },
                { selector: "h2.cart-title" },
                { selector: "p.description" },
                { selector: "a.cart-button" },
            ];

            elements.forEach(item => {
                let el = $(item.selector);
                let clone = el.clone(true);
                el.before(clone);
                $(item.selector + ":last").remove();
            });
        });
    };
    swiperSlide();

    function mainCarousel() {
        $(".main-carousel").owlCarousel({
            loop: true,
            margin: 30,
            dots: true,
            smartSpeed: 800,
            responsive: {
                0: { items: 1 },
                600: { items: 2 },
                1200: { items: 3 },
            }
        });
    }
    mainCarousel();
    function articleCarousel() {
        $(".articles-carousel").owlCarousel({
            loop: true,
            margin: 30,
            dots: true,
            smartSpeed: 800,
            responsive: {
                0: { items: 1 },
                600: { items: 2 },
                1200: { items: 3 },
            }
        });
    }
    articleCarousel();
});
