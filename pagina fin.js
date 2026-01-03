document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
        document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");
    });
});

const materias = [
    {
        nombre: "Álgebra Lineal",
        docente: "Ing. Laura Hernández",
        duracion: "8 meses",
        nivel: "Licenciatura",
        ambito: "Nacional",
        descripcion: "Desarrolla el pensamiento lógico y matemático.",
        certificado: "SEP",
        estrellas: 5,
        img: "https://cdn-icons-png.flaticon.com/512/4149/4149680.png"
    },
    {
        nombre: "Programación Web",
        docente: "Mtro. Carlos Méndez",
        duracion: "5 meses",
        nivel: "Técnico / Licenciatura",
        ambito: "Estatal",
        descripcion: "Aprende a crear sitios web profesionales.",
        certificado: "Academy Nova",
        estrellas: 4,
        img: "https://cdn-icons-png.flaticon.com/512/1006/1006363.png"
    },
    {
        nombre: "Inglés",
        docente: "Mtra. Ivone Hernández",
        duracion: "8 meses",
        nivel: "Básico a Avanzado",
        ambito: "Nacional",
        descripcion: "Mejora tus habilidades comunicativas.",
        certificado: "Cambridge",
        estrellas: 5,
        img: "https://cdn-icons-png.flaticon.com/512/197/197374.png"
    },
{
    nombre: "Lenguaje y Comunicación",
    docente: "Mtra. Sofía Ramírez",
    duracion: "6 meses",
    nivel: "Bachillerato",
    ambito: "Estatal",
    descripcion: "Desarrolla habilidades de lectura, escritura y expresión oral.",
    certificado: "Institucional",
    estrellas: 4,
    img: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png"
},
{
    nombre: "Ciencias Naturales",
    docente: "Dr. Carlos Méndez",
    duracion: "7 meses",
    nivel: "Secundaria",
    ambito: "Regional",
    descripcion: "Explora los principios básicos de la biología, física y química.",
    certificado: "Educativo",
    estrellas: 5,
    img: "https://cdn-icons-png.flaticon.com/512/3208/3208752.png"
},
{
    nombre: "Historia General",
    docente: "Lic. Andrea Torres",
    duracion: "5 meses",
    nivel: "Bachillerato",
    ambito: "Nacional",
    descripcion: "Analiza los hechos históricos más relevantes de la humanidad.",
    certificado: "Académico",
    estrellas: 3,
    img: "https://cdn-icons-png.flaticon.com/512/2231/2231696.png"
},
{
    nombre: "Formación Cívica y Ética",
    docente: "Mtro. Daniel López",
    duracion: "4 meses",
    nivel: "Secundaria",
    ambito: "Local",
    descripcion: "Fomenta valores, responsabilidad social y participación ciudadana.",
    certificado: "Constancia",
    estrellas: 4,
    img: "https://cdn-icons-png.flaticon.com/512/942/942748.png"
},
{
    nombre: "Tecnología Básica",
    docente: "Ing. Mariana Cruz",
    duracion: "6 meses",
    nivel: "Técnico",
    ambito: "Nacional",
    descripcion: "Introduce el uso responsable de herramientas tecnológicas y digitales.",
    certificado: "Técnico",
    estrellas: 5,
    img: "https://cdn-icons-png.flaticon.com/512/2920/2920244.png"
}
];

const grid = document.getElementById("materias-grid");

materias.forEach(m => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${m.img}">
        <h3>${m.nombre}</h3>
        <p class="info"><strong>Docente:</strong> ${m.docente} (editable)</p>
        <p class="info"><strong>Duración:</strong> ${m.duracion}</p>
        <p class="info"><strong>Nivel:</strong> ${m.nivel}</p>
        <p class="info"><strong>Ámbito:</strong> ${m.ambito}</p>
        <p class="info"><strong>Beneficio:</strong> ${m.descripcion}</p>
        <p class="info"><strong>Aval:</strong> ${m.certificado}</p>
        <p class="estrellas">${"★".repeat(m.estrellas)}</p>

        <label>Interés:</label>
        <select>
            <option>Muy alto</option>
            <option>Alto</option>
            <option>Medio</option>
        </select>
    `;
    grid.appendChild(card);
});