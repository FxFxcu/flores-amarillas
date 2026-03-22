// Seleccionamos los elementos de la web
        const boton = document.getElementById('boton-sorpresa');
        const titulo = document.getElementById('titulo');
        const subtitulo = document.getElementById('subtitulo');
        const parrafo = document.getElementById('parrafo');
        const imagen = document.getElementById('imagen-flores');

        // Agregamos el evento de click al botón
        boton.addEventListener('click', function() {
            // 1. Cambiamos los textos
            titulo.innerHTML = '¡TE <span>AMOOOOOOO!</span>';
            subtitulo.innerText = 'MUAAAAAAAAAAAAAAAAAAA';
            parrafo.innerText = 'Nunca dejes de brillar mi reina. Que sepas que aca hay una personita que te ama muchio, y que le encanta tu sonrisita y tu forma de ser<3. Nunca borres esa sonrisa mi amor, te amo mucho💋🌹';
            
            // 2. Cambiamos la imagen suavemente (efecto visual)
            imagen.style.opacity = 0; // La ocultamos un instante
            
            setTimeout(() => {
                // Cambiamos la ruta de la imagen por otra de flores amarillas (un girasol)
                imagen.src = 'segunda-foto.jfif';
                imagen.style.opacity = 1; // La volvemos a mostrar
            }, 500); // 500 milisegundos de espera

            // 3. Ocultamos el botón para que el diseño quede limpio
            boton.style.display = 'none';
        });