$( document ).ready(function() {
    var activeLang = document.getElementById('activeLang');
    var clickEn = document.getElementById('en-gb');
    var clickGe = document.getElementById('ge-ka');

    clickEn.addEventListener('click', () => {
        activeLang.src="image/uk.png";
        clickEn.style.display='none';
        clickGe.style.display='block';
    });
    clickGe.addEventListener('click', () => {
        activeLang.src="image/Geo.png";
        clickEn.style.display='block';
        clickGe.style.display='none';
    });

    if (window.location.search == '?lang=ge'){
        activeLang.src="image/Geo.png";
        clickEn.style.display='block';
        clickGe.style.display='none';
        document.getElementById('marker').innerHTML='ge';
    }else if (window.location.search == '?lang=en') {
        activeLang.src="image/uk.png";
        clickEn.style.display='none';
        clickGe.style.display='block';
        document.getElementById('marker').innerHTML='en';
        document.querySelectorAll('[data-en]').forEach((el) => {
            el.textContent = el.dataset.en;
        });
    }else {
        activeLang.src="image/Geo.png";
        clickEn.style.display='block';
        clickGe.style.display='none';
        document.getElementById('marker').innerHTML='ge';
        window.location.replace('?lang=ge');
    }

});