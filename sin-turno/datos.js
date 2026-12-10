// Lo que se cambia para cada cliente.
const NEGOCIO = {
  ejemplo: true, // en false para un cliente real: saca los avisos de muestra
  conTurno: false, // en false si atienden por orden de llegada
  nombre: "Salón Yvoty",
  titulo: "Salí con el pelo que tenías en mente",
  frase: "Color, corte y peinado en Sajonia, Asunción.",
  whatsapp: "", // ej. "595981000000". Vacío: WhatsApp deja elegir el contacto
  instagram: "", // ej. "https://instagram.com/tunegocio"
  direccion: "Calle de ejemplo 123, barrio Sajonia, Asunción",
  mapa: "Barrio Sajonia, Asunción, Paraguay",
  portada: "photo-1470259078422-826894b933aa",
  local: "photo-1600948836101-f9ffda59d250",
  // Un renglón por día, de domingo a sábado: [abre, cierra] o null si está cerrado
  horarios: [null, null, [8, 19], [8, 19], [8, 19], [8, 19], [8, 17]],
  servicios: [
    ["Corte", "Con lavado y secado", 60000, "photo-1779350676620-fde279b1d023"],
    ["Brushing", "Liso o con ondas", 50000, "photo-1580618672591-eb180b1a973f"],
    ["Color completo", "De raíz a puntas", 180000, "photo-1617391654484-2894196c2cc9"],
    ["Balayage", "Incluye matizado", 350000, "photo-1785456283212-338f5bc44d50"],
    ["Peinado de fiesta", "Con prueba previa", 150000, "photo-1672788725446-c303ec2b318e"],
    ["Manos", "Esmaltado semipermanente", 70000, "photo-1632345031435-8727f6897d53"]
  ],
  trabajos: [
    ["Recogido cobrizo", "photo-1672788709547-6d7f239972c3"],
    ["Rubio ceniza con ondas", "photo-1605980766335-d3a41c7332a1"],
    ["Semirrecogido con trenza", "photo-1614020863825-28a0bb7e3c3c"],
    ["Peinado de novia", "photo-1581674210501-c760093514e8"],
    ["Recogido con perlas", "photo-1769869174682-19e960909bdb"]
  ]
};
