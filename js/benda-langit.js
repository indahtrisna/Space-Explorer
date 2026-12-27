//mengganti planet saat klik planet dibawah
(function bendaLangitSwitcher(){
    const tabs = document.querySelectorAll(".planet_tab");
    const planets = document.querySelectorAll(".planet");
    if(tabs.length === 0 || planets.length === 0) return;

    const DEFAULT = "bulan";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function exists(name) {
        return [...planets].some((p) => p.dataset.planet === name);
    }

    //menampilkan satu planet, yang lain tidak
    function show(name, fromClick){
        if(!exists(name)) name = DEFAULT;

        planets.forEach((p) => {
            const on = p.dataset.planet === name;
            p.hidden =!on;
            if (on){
                p.classList.remove("is-enter");
                void p.offsetWidth;
                p.classList.add("is-enter");
            }
        });
        // menandai tombol yang sedang aktif
        tabs.forEach((t) => {
            const on = t.dataset.planet === name;
            t.classList.toggle("is-active", on);
            t.setAttribute("aria-pressed", on);
            if(on && fromClick){
                t.scrollIntoView({inline: "center", block: "nearest", behavior: reduceMotion ? "auto": "smooth"});
            }
        });
        
        if(fromClick){
            try {history.replaceState(null, "", "#" + name);}catch (e){}
        }
    }

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => show(tab.dataset.planet, true));
    });

    window.addEventListener("hashchange", () => show(location.hash.slice(1), false));

    show(location.hash.slice(1), false);
})();