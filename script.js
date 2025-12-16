const apiKey = "96e216f310fa9bcca549e9769322679f";
const url = `https://gnews.io/api/v4/top-headlines?lang=es&country=mx&max=5&apikey=${apiKey}`;

const contenedorNoticias = document.getElementById("noticias");
const btnRefrescar = document.getElementById("btnRefrescar");

function cargarNoticias() {
    contenedorNoticias.innerHTML = "<p>Actualizando noticias...</p>";

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Error al conectar con la API");
            }
            return response.json();
        })
        .then(data => {
            contenedorNoticias.innerHTML = "";

            if (data.articles.length === 0) {
                contenedorNoticias.innerHTML = "<p>No hay noticias disponibles.</p>";
                return;
            }

            data.articles.forEach(noticia => {
                const div = document.createElement("div");
                div.classList.add("noticia");

                div.innerHTML = `
                    <h2>
                        <a href="${noticia.url}" target="_blank">
                            ${noticia.title}
                        </a>
                    </h2>
                    <p>${noticia.description || "Sin descripción disponible."}</p>
                `;

                contenedorNoticias.appendChild(div);
            });
        })
        .catch(error => {
            contenedorNoticias.innerHTML =
                "<p>Error al cargar las noticias. Intenta más tarde.</p>";
            console.error(error);
        });
}

btnRefrescar.addEventListener("click", cargarNoticias);

// Cargar noticias al iniciar
cargarNoticias();

