const fs = require("node:fs");
const vm = require("node:vm");

const file = "plans.js";
const source = fs.readFileSync(file, "utf8");
const plans = vm.runInNewContext(`${source}; SUBLIMAWEB_PLANS`, {});

const exactExamples = new Map([
  ["Nombre y actividad del negocio", ["Sublimaweb", "restaurante local", "clínica estética"]],
  ["Objetivo principal de la landing page", ["agendar citas", "captar leads", "vender un producto"]],
  ["Producto o servicio específico que ofrece", ["diseño web", "menú digital", "asesoría SEO"]],
  ["Notas adicionales del cliente, acuerdos, contexto importante, riesgos, pendientes o información que no encaja en las preguntas anteriores", ["cliente envía fotos el lunes", "aprobar con gerencia", "pendiente acceso al hosting"]]
]);

const exampleRules = [
  [/público objetivo|audiencia|buyer persona|cliente ideal|a quién le hablamos/i, ["mujeres 25-35", "empresas B2B", "clientes en Medellín"]],
  [/objetivo|meta principal|prioridad|acción debe realizar|CTA|llamada a la acción/i, ["comprar ahora", "pedir cotización", "escribir a WhatsApp"]],
  [/propuesta de valor|problema que resuelve|diferencia|diferenciación|única/i, ["entrega rápida", "precio justo", "atención personalizada"]],
  [/objeción|objeciones/i, ["precio alto", "falta de confianza", "tiempo de entrega"]],
  [/referencias|moodboard|ejemplos|estilo|competidores|marcas|sitios web/i, ["minimalista", "premium", "colorido"]],
  [/logo|logotipo|manual de marca|colores|tipografías|identidad|brandbook/i, ["logo SVG", "#0F766E", "Montserrat"]],
  [/foto|fotografía|fotos|videos|material visual|clips|RAW|cámara|locación/i, ["fotos del local", "video vertical", "producto en fondo blanco"]],
  [/correo|email|teléfono|WhatsApp|número|contacto/i, ["ventas@empresa.com", "+57 300 000 0000", "mensaje de bienvenida"]],
  [/dominio|hosting|web|sitio|CMS|WordPress|Shopify|backend|landing/i, ["miempresa.com", "WordPress", "Shopify"]],
  [/acceso|credenciales|administrador|Business Manager|Search Console|GA4|Tag Manager|Pixel|cuenta activa/i, ["usuario admin", "acceso Meta", "propiedad GA4"]],
  [/medir|métrica|KPI|evento|conversiones|ROAS|CPC|CPL|CPA|reporte|dashboard|Looker|Analytics/i, ["clics en WhatsApp", "envíos de formulario", "ventas cerradas"]],
  [/ticket|margen|presupuesto|inversión|rentable|valor estimado/i, ["ticket $150.000", "margen 40%", "presupuesto diario"]],
  [/ventas|venta|cerradas/i, ["10 ventas/mes", "cierre por llamada", "venta en tienda"]],
  [/lead|prospecto|CRM|pipeline|HubSpot|Sheets|base de datos|campos/i, ["nombre", "teléfono", "servicio de interés"]],
  [/seguimiento|recordatorio|24|48|secuencia|bienvenida/i, ["correo inicial", "recordatorio 24h", "mensaje 48h"]],
  [/reseñas|reviews|reputación|comentarios negativos|crisis/i, ["reseña 5 estrellas", "queja por demora", "respuesta pública"]],
  [/legal|política|datos personales|Habeas|GDPR|consentimiento|términos|privacidad|disclaimer/i, ["checkbox legal", "política de datos", "aviso de privacidad"]],
  [/catálogo|producto|SKU|stock|inventario|variantes|categoría|feed/i, ["camiseta roja", "SKU-001", "stock 25"]],
  [/pasarela|PSE|Nequi|Daviplata|tarjetas|pago|divisas/i, ["Wompi", "PSE", "tarjeta débito"]],
  [/envío|logística|garantía|cambios|devoluciones|transportadora/i, ["Servientrega", "envío gratis", "garantía 30 días"]],
  [/ERP|API|webhooks|integración|sistema|Siigo|Alegra|SAP|World Office|Defontana/i, ["Siigo", "API REST", "webhook de pedido"]],
  [/frecuencia|cada cuánto|tiempo real|diario|por horas|mensual|semanal|quincenal/i, ["diario", "semanal", "tiempo real"]],
  [/plantilla|template|Meta|aprobación inicial/i, ["confirmación", "cotización", "recordatorio"]],
  [/tono|personalidad|voz|formal|casual|corporativo|cercano|emojis/i, ["formal", "cercano", "divertido"]],
  [/menú|submenú|opciones|FAQ|preguntas frecuentes/i, ["horarios", "precios", "ubicación"]],
  [/humano|asesor|handoff|escalar|transferir|redirección/i, ["ventas", "soporte", "asesor principal"]],
  [/horario|turno|ausencia|departamento|área/i, ["lunes a viernes", "turno tarde", "área soporte"]],
  [/etiqueta|estado|clasificar|origen|etapa/i, ["nuevo", "cotizado", "ganado"]],
  [/contenido|copy|texto|artículo|blog|H1|H2|H3|keyword|SEO/i, ["copy promocional", "artículo guía", "keyword local"]],
  [/lead magnet|descargar|recurso|ebook|checklist|guía|mini-curso/i, ["ebook", "checklist", "plantilla"]],
  [/enlace|link|página comercial|indexación/i, ["URL de servicio", "blog relacionado", "landing de venta"]],
  [/país|internacional|México|España|EE\.? UU\.?|idioma|mercado/i, ["México", "España", "EE. UU."]],
  [/PR|vocero|medio|blog|autoridad|menciones/i, ["entrevista", "nota de prensa", "blog del sector"]],
  [/canal|TikTok|LinkedIn|YouTube|Meta|Google|Instagram|Facebook/i, ["Instagram", "Google", "LinkedIn"]],
  [/pauta|anuncio|Ads|campaña|segmentación|remarketing|lookalike/i, ["Meta Ads", "Google Search", "remarketing"]],
  [/Reel|video|audiovisual|subtítulos/i, ["Reel educativo", "testimonio", "detrás de cámaras"]],
  [/comunidad|comentarios|mensajes directos|responder/i, ["comentario público", "DM de precio", "queja"]],
  [/calendario|fechas|eventos|días|horarios|publicar/i, ["lunes 9 a.m.", "Día de la Madre", "Black Friday"]],
  [/QR|menú digital|alojará|actualizará precios/i, ["QR en mesa", "PDF web", "link del menú"]],
  [/imprenta|impresión|sangrado|márgenes|gramaje|acabado|foil|barniz|relieve|laminado|stamping/i, ["sangrado 3 mm", "papel mate", "foil dorado"]],
  [/tarjeta|firma|papelería|sobres|carpetas|membretada/i, ["tarjeta comercial", "firma HTML", "hoja membretada"]],
  [/empaque|etiqueta|nutricional|código de barras|envase|advertencia/i, ["tabla nutricional", "código EAN", "frasco 250 ml"]],
  [/valla|pendón|distancia|velocidad|exterior|interior/i, ["valla vial", "pendón local", "lectura peatonal"]],
  [/PPT|presentación|diapositivas|proyector|dossier/i, ["pitch comercial", "10 diapositivas", "dossier PDF"]],
  [/archivo|PDF|PNG|JPG|SVG|vector|editable/i, ["PDF final", "PNG", "archivo editable"]],
  [/capacitación|documentación|transferencia|manual/i, ["manual PDF", "videollamada", "diagrama de flujo"]],
  [/SLA|incidencia|soporte|tiempos de respuesta/i, ["4 horas hábiles", "incidente crítico", "soporte mensual"]],
  [/responsable|quién|persona encargada|asistirá|participará|tomador de decisión/i, ["gerente", "líder comercial", "administrador"]],
  [/qué temas no deben|prohibido|evitar|no debe/i, ["política", "descuentos falsos", "promesas médicas"]],
  [/qué pasa si|cuando|casos|situaciones/i, ["cliente molesto", "sin stock", "pago rechazado"]],
  [/cuántos|cantidad|número/i, ["3 servicios", "10 productos", "2 aprobadores"]],
  [/dónde|de dónde/i, ["sitio web", "WhatsApp", "Google Sheets"]],
  [/cuál|qué/i, ["opción principal", "dato requerido", "prioridad definida"]]
];

function stripExistingExamples(description) {
  return description.replace(/\s*\(Ejemplos:[^)]+\)\.?$/i, "").trim();
}

function getExamples(question, group, plan) {
  const text = typeof question === "object" ? question.texto : question;
  if (exactExamples.has(text)) return exactExamples.get(text);
  const context = `${text} ${group.grupo} ${plan.titulo} ${plan.categoria}`;
  const rule = exampleRules.find(([pattern]) => pattern.test(context));
  if (rule) return rule[1];
  return ["dato clave", "pendiente", "prioridad"];
}

for (const plan of plans) {
  for (const group of plan.preguntasCliente) {
    group.preguntas = group.preguntas.map((question) => {
      const item = typeof question === "object" ? question : { texto: question, descripcion: "" };
      const baseDescription = stripExistingExamples(item.descripcion || "Sirve para aclarar el alcance y registrar la información necesaria.");
      const examples = getExamples(item, group, plan);
      return {
        ...item,
        descripcion: `${baseDescription} (Ejemplos: ${examples[0]}; ${examples[1]}; ${examples[2]}.)`
      };
    });
  }
}

fs.writeFileSync(file, `const SUBLIMAWEB_PLANS = ${JSON.stringify(plans, null, 2)};\n`, "utf8");
console.log(`Ejemplos agregados a ${plans.length} planes.`);
