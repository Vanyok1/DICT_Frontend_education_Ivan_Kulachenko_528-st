console.log("Сайт кафедри завантажено успішно!");
(() => {
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.main-menu');
    if (!toggle || !menu) return;

    const setOpen = (open) => {
        menu.classList.toggle('show', open);
        toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () => {
        setOpen(!menu.classList.contains('show'));
    });

    menu.addEventListener('click', (e) => {
        if (e.target.closest('.menu-link')) setOpen(false);
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('nav')) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
    });

    window.matchMedia('(min-width: 1200px)').addEventListener('change', (e) => {
        if (e.matches) setOpen(false);
    });
})();
