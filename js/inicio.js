const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

const botones = document.querySelectorAll(".btn-vermas");

botones.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".docente-card");
    card.classList.toggle("active");

    btn.textContent = card.classList.contains("active")
      ? "Ver menos"
      : "Ver más";
  });
});

document.querySelectorAll(".unidad").forEach(unidad => {
  unidad.addEventListener("click", () => {
    const contenido = unidad.querySelector(".contenido");

    if (contenido.style.display === "block") {
      contenido.style.display = "none";
    } else {
      contenido.style.display = "block";
    }
  });
});

async function descargarPDF() {
  const { jsPDF } = window.jspdf;
  const elemento = document.getElementById("cronogramaPDF");

  const canvas = await html2canvas(elemento, { scale: 2 });

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");

  const anchoPDF = 210;
  const altoPDF = 297;
  const altoImagen = (canvas.height * anchoPDF) / canvas.width;

  let posicion = 0;

  pdf.addImage(imgData, "PNG", 0, posicion, anchoPDF, altoImagen);

  while (altoImagen + posicion > altoPDF) {
    posicion -= altoPDF;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, posicion, anchoPDF, altoImagen);
  }

  pdf.save("Cronograma_CFIS_2026.pdf");
}



