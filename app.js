var menuLinks = document.getElementsByClassName("menu-links");
var contenidoMenu = document.getElementsByClassName("contenido-menu");
var tit = document.getElementById("tit");
var hea = document.getElementById("hea");

class Proyecto {
    constructor(titulo, descripcion, enlace) {
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.enlace = enlace;
        this.video = "img/backProy.mp4";
    }

    crearTarjeta(activo = false) {
        var tarjeta = document.createElement("div");
        tarjeta.className = activo ? "pu-column active" : "pu-column";

        var video = document.createElement("video");
        video.className = "imgProy";
        video.style.width = "100%";
        video.style.height = "100%";
        video.style.objectFit = "cover";
        video.autoplay = true;
        video.muted = true;
        video.loop = true;

        var fuente = document.createElement("source");
        fuente.src = this.video;
        fuente.type = "video/mp4";
        video.appendChild(fuente);
        video.appendChild(document.createTextNode("Your browser does not support the video tag."));

        var contenido = document.createElement("div");
        contenido.className = "layer";

        var titulo = document.createElement("h2");
        titulo.textContent = this.titulo;

        var descripcion = document.createElement("p");
        descripcion.textContent = this.descripcion;

        var enlace = document.createElement("a");
        enlace.className = "project-link";
        enlace.href = this.enlace;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        enlace.textContent = "ver proyecto";

        contenido.append(titulo, descripcion, enlace);
        tarjeta.append(video, contenido);
        return tarjeta;
    }
}

var proyectosPersonales = [
    new Proyecto("Volando Va", "Desarrollo de soluciones para logística de última milla y automatización de entregas.", "https://github.com/quemerotw"),
    new Proyecto("Portfolio personal", "Sitio web personal desarrollado con HTML, CSS y JavaScript.", "https://github.com/quemerotw"),
    new Proyecto("Server Streaming de contenido audiovisual doméstico", "Servidor para streaming doméstico de contenido audiovisual. Tecnologías: Python, CSS y HTML.", "https://github.com/quemerotw"),
    new Proyecto("BabyBook", "Libro de fotos digital para familias. Tecnologías: .NET, React, Supabase con SQL y Entity Framework.", "https://github.com/quemerotw")
];

var proyectosUniversitarios = [
    new Proyecto("Sistema de gestión de institución educativa", "Implementado en C y PostgreSQL.", "https://github.com/quemerotw"),
    new Proyecto("Sistema de gestión de institución deportiva", "Implementado en C# y PostgreSQL.", "https://github.com/quemerotw"),
    new Proyecto("Sistema de fotomulta con Arduino", "Implementado en C para el modelo p33FJ256GP710.", "https://github.com/quemerotw")
];

function renderizarProyectos() {
    var contenedorPersonal = document.querySelector(".proyPersonal");
    var contenedorUniversitario = document.querySelector(".proyUni");

    proyectosPersonales.forEach(function (proyecto, indice) {
        contenedorPersonal.appendChild(proyecto.crearTarjeta(indice === 0));
    });

    proyectosUniversitarios.forEach(function (proyecto, indice) {
        contenedorUniversitario.appendChild(proyecto.crearTarjeta(indice === 0));
    });

    $(".proyPersonal-list").owlCarousel({
        autoWidth: true,
        loop: true,
        freeDrag: false,
        items: 7,
        nav: true,
        dots: false,
        navContainer: ".navCarrouselPersonal"
    });

    $(".proyUni-list").owlCarousel({
        autoWidth: true,
        loop: true,
        freeDrag: false,
        items: 7,
        nav: true,
        dots: false,
        navContainer: ".navCarrousel"
    });

    $(".custom-carousel").on("click", ".pu-column", function () {
        $(".custom-carousel .pu-column").not($(this)).removeClass("active");
        $(this).toggleClass("active");
    });
}

renderizarProyectos();

function opentab(nombreMenu) {
    for (menu of menuLinks) {
        menu.classList.remove("activeL");
    }
    for (contenido of contenidoMenu) {
        contenido.classList.remove("activeC");
    }
    event.currentTarget.classList.add("activeL");
    document.getElementById(nombreMenu).classList.add("activeC");
}

function positionHeaderImageCard() {
    var imageCard = document.querySelector(".header-image-card");
    var mobileLayout = window.matchMedia("(max-width: 600px)");

    function updatePosition() {
        var target = document.querySelector(mobileLayout.matches ? ".row-about" : "#cH");
        if (target && imageCard.parentElement !== target) {
            if (mobileLayout.matches) {
                target.prepend(imageCard);
            } else {
                target.appendChild(imageCard);
            }
        }
    }

    updatePosition();
    mobileLayout.addEventListener("change", updatePosition);
}



function loaded(){
    positionHeaderImageCard();
    var boxes = [document.createElement('div'),document.createElement('div')];
    boxes.forEach(box => {
        box.className = 'box';
        box.style.width = '100vw';
        box.style.height = '100vh';
        box.style.zIndex = '500';
        box.style.background = 'white';
        box.style.position = 'fixed';
        box.style.mixBlendMode = 'difference';
        box.style.top = '-50%';
        box.style.boxShadow = '0px 0px 20px 20px';
        if (screen.width < 600) {
            box.style.width = '200vh';
            box.style.height = '60vw';
            box.style.top='-20vh';
        }
        document.body.appendChild(box);
    });
    boxes[0].style.left = '-20px';
    boxes[1].style.right = '-20px';
    boxes[0].style.transformOrigin = 'left ';
    boxes[1].style.transformOrigin = 'right ';
    boxes[0].style.animation = 'rotate 2s ease forwards';
    boxes[1].style.animation = 'rotate2 2s ease forwards';
    if (screen.width < 600) {
        document.body.removeChild(boxes[0]);
        setTimeout(function(){
            boxes[1].style.rotate = '-70deg';
            boxes[1].style.animation = 'tra2 2s ease forwards';
        }, 2500);
    }

    else{
        setTimeout(function(){
            boxes[0].style.rotate = '80deg';
            boxes[1].style.rotate = '-80deg';
            boxes[0].style.animation = 'tra 2s ease-in forwards';
            boxes[1].style.animation = 'tra2 2s ease-in forwards';
        }, 2500);
    }
    
    setTimeout(function(){
        document.body.removeChild(boxes[0]);
        document.body.removeChild(boxes[1]);
    }, 7500);
}

var sideMenu = document.getElementById("side-menu");

function openMenu(){
    sideMenu.style.right="0";
}

function closeMenu() {
    sideMenu.style.right="-100vw";
}
