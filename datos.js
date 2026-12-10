// Lo único que se cambia para cada cliente.
const NEGOCIO = {
  ejemplo: true, // en false para un cliente real: saca el aviso de muestra
  nombre: "Salón Yvoty",
  frase: "Color, corte y peinado en el barrio Sajonia.",
  whatsapp: "", // ej. "595981000000". Vacío: WhatsApp deja elegir el contacto
  direccion: "Calle de ejemplo 123, Sajonia, Asunción",
  mapa: "https://www.google.com/maps/search/?api=1&query=Sajonia+Asuncion",
  horarios: [["Lunes", "Cerrado"], ["Martes a viernes", "08:00 a 19:00"], ["Sábado", "08:00 a 17:00"], ["Domingo", "Cerrado"]],
  servicios: [
    ["Corte", "Con lavado", 60000],
    ["Brushing", "Según el largo", 50000],
    ["Color completo", "Raíz a puntas", 180000],
    ["Mechas o balayage", "Incluye matizado", 350000],
    ["Peinado para evento", "Con prueba previa", 150000],
    ["Manos", "Esmaltado semipermanente", 70000]
  ]
};
