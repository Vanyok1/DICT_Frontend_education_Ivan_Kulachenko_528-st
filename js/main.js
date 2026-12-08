console.log("Сайт кафедри завантажено успішно!");
$(function () {
    const $toggle = $('.menu-toggle');
    const $menu = $('.main-menu');

    if ($toggle.length && $menu.length) {
        const setOpen = (open) => {
            $menu.toggleClass('show', open);
            $toggle.attr('aria-expanded', String(open));
        };

        $toggle.on('click', function () {
            setOpen(!$menu.hasClass('show'));
        });

        $menu.on('click', '.menu-link', function () {
            setOpen(false);
        });

        $(document).on('click', function (e) {
            if (!$(e.target).closest('nav').length) setOpen(false);
        });

        $(document).on('keydown', function (e) {
            if (e.key === 'Escape') setOpen(false);
        });

        window.matchMedia('(min-width: 1200px)').addEventListener('change', function (e) {
            if (e.matches) setOpen(false);
        });
    }

    const $langWrapper = $('.lang-wrapper');
    const $langLinks = $langWrapper.find('a');
    const setLang = ($link) => {
        if ($link.hasClass('is-active')) return;
        $langLinks.removeClass('is-active').removeAttr('aria-current');
        $link.addClass('is-active').attr('aria-current', 'true');
    };

    $langWrapper.on('click', function (e) {
        e.preventDefault();
        const $link = $(e.target).closest('a');

        if ($link.length) {
            setLang($link);
        } else {
            setLang($langLinks.not('.is-active').first());
        }
    });

    const $slickElement = $('#news .news-cards');

    if ($slickElement.length && $.fn.slick) {
        $slickElement.not('.slick-initialized').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            infinite: true,
            speed: 500,
            dots: false,
            arrows: true,
            autoplay: false,
            autoplaySpeed: 3000,
            centerMode: true,
            centerPadding: '0',
            variableWidth: false,
            fade: false,
            cssEase: 'ease-in-out',
            prevArrow: $('#news .carousel-controls button').eq(0),
            nextArrow: $('#news .carousel-controls button').eq(1),
            responsive: [
                { breakpoint: 1200, settings: { slidesToShow: 4 } },
                { breakpoint: 992,  settings: { slidesToShow: 2 } },
                { breakpoint: 576,  settings: { slidesToShow: 1 } }
            ]
        });
    }
});
