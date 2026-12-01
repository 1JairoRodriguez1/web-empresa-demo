// Cambia este número por tu WhatsApp real con código de país (sin + ni espacios, ej: 573001234567)
const WHATSAPP_NUMBER = "573102479767";

const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const empresa = document.getElementById("empresa").value.trim();
    const servicio = document.getElementById("servicio").value;
    const mensaje = document.getElementById("mensaje").value.trim();

    const texto =
      `Hola Jairo, soy ${nombre} de ${empresa}. ` +
      `Me interesa: ${servicio}. ` +
      (mensaje ? `Detalles: ${mensaje}` : "");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
  });
}
