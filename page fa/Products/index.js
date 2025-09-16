$("document").ready(function () {
    $("div.select-icon").click(() => {
        $("body").addClass("expanded");
        var closeBtn = $("button.close-btn");
        closeBtn.click(function () {
            $("body").removeClass("expanded");
        });
    });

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

});