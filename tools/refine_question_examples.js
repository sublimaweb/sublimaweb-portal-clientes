const fs = require("node:fs");
const vm = require("node:vm");

const file = "plans.js";
const source = fs.readFileSync(file, "utf8");
const plans = vm.runInNewContext(`${source}; SUBLIMAWEB_PLANS`, {});

function stripExamples(description) {
  return description.replace(/\s*\(Ejemplos:[^)]+\)\.?$/i, "").trim();
}

const exactExamples = new Map([
  ["Nombre y actividad del negocio", ["Sublimaweb - diseño web", "La Brasa - restaurante", "Dra. Ana Pérez - estética"]],
  ["Objetivo principal de la landing page", ["agendar valoraciones", "recibir cotizaciones", "vender curso online"]],
  ["Acción esperada del usuario: agendar, cotizar, comprar o captar lead", ["clic en WhatsApp", "llenar formulario", "pagar en checkout"]],
  ["Producto o servicio específico que ofrece", ["landing para abogados", "menú QR para restaurante", "tratamiento facial premium"]],
  ["Problema que resuelve y propuesta de valor única", ["reduce tiempos de reserva", "aumenta confianza antes de comprar", "centraliza pedidos por WhatsApp"]],
  ["Correo exacto donde deben llegar los formularios", ["ventas@marca.com", "contacto@restaurante.com", "gerencia@empresa.com"]],
  ["Número de WhatsApp con código de país", ["+57 300 123 4567", "+1 305 000 0000", "+52 55 0000 0000"]],
  ["Mensaje pre-escrito para abrir el chat de WhatsApp", ["Hola, quiero una cotización", "Hola, deseo agendar una cita", "Hola, vengo desde la página web"]],
  ["¿Cuál es el dominio?", ["sublimaweb.com", "mirestaurante.com.co", "clinicabelleza.com"]],
  ["Nombres exactos de hasta 3 cuentas: contacto@, ventas@, gerencia@", ["contacto@empresa.com", "ventas@empresa.com", "soporte@empresa.com"]],
  ["2 o 3 URLs de sitios web que admire por estética o rendimiento", ["https://apple.com", "https://stripe.com", "https://notion.so"]],
  ["¿Qué eventos deben configurarse como conversiones principales en GA4?", ["clic WhatsApp", "form_submit", "purchase"]],
  ["¿Desea medir clics en WhatsApp, envíos de formulario o visitas como evento de conversión?", ["clic en WhatsApp", "envío de formulario", "visita a página clave"]],
  ["¿Existe Google Tag Manager instalado o se debe configurar desde cero?", ["contenedor GTM existente", "crear GTM nuevo", "acceso pendiente"]],
  ["¿Cuál es el ticket promedio o valor estimado de una conversión generada por la web?", ["$120.000 por pedido", "$800.000 por servicio", "$2.500.000 por proyecto"]],
  ["¿Cuál es el producto o categoría prioritaria para lanzar primero?", ["camisetas oversize", "postres fríos", "servicios corporativos"]],
  ["¿Qué margen aproximado tienen los productos principales?", ["35% en ropa", "50% en servicios", "20% en electrónica"]],
  ["¿Qué canales traerán tráfico a la tienda: redes, pauta, SEO, WhatsApp o email?", ["Instagram Ads", "SEO local", "lista de WhatsApp"]],
  ["¿Qué sistemas tienen API, webhooks o documentación técnica disponible?", ["Siigo API", "Shopify webhooks", "WooCommerce REST API"]],
  ["¿Qué nivel de actualización requiere cada dato: tiempo real, por horas o diario?", ["stock en tiempo real", "precios cada noche", "catálogo semanal"]],
  ["¿Qué KPIs ejecutivos deben verse en reportes: ventas, stock, margen, categoría o región?", ["ventas por categoría", "stock crítico", "margen por región"]],
  ["¿Dónde se usará primero la identidad: redes, web, empaque, papelería o local físico?", ["perfil de Instagram", "empaque de producto", "fachada del local"]],
  ["¿Qué formatos necesita con mayor urgencia después del logo?", ["foto de perfil", "tarjeta de presentación", "plantilla de post"]],
  ["¿Hay colores, símbolos o estilos que la marca no debe usar?", ["no usar rojo", "evitar estilo infantil", "no usar íconos médicos"]],
  ["¿Qué servicios o productos tienen mejor margen y deben priorizarse en Google?", ["limpieza dental", "menú ejecutivo", "mantenimiento empresarial"]],
  ["¿Qué competidores locales aparecen hoy por encima en Google Maps?", ["Clínica Sonríe", "Restaurante La 80", "Taller El Norte"]],
  ["¿Qué producto o servicio final debe impulsar cada bloque de contenidos?", ["consulta inicial", "plan mensual", "producto premium"]],
  ["¿Qué lead magnet o incentivo puede capturar correos o conversaciones desde el blog?", ["guía descargable", "diagnóstico gratis", "cupón 10%"]],
  ["¿Qué artículos deberían enlazar hacia páginas comerciales prioritarias?", ["blog de cuidados -> servicio facial", "guía SEO -> auditoría", "receta -> menú digital"]],
  ["¿Qué canales requieren guía específica de tono: WhatsApp, email, redes, web o punto físico?", ["WhatsApp cercano", "email corporativo", "redes aspiracionales"]],
  ["¿Qué situaciones de crisis o reclamo ocurren con más frecuencia?", ["retraso en envío", "producto agotado", "mala experiencia en local"]],
  ["¿Qué países puede atender comercial y logísticamente desde hoy?", ["Colombia", "México", "Estados Unidos"]],
  ["¿Qué términos cambian por país para nombrar el producto o servicio?", ["chaqueta/chamarra/cazadora", "computador/ordenador", "carro/coche"]],
  ["¿Qué preguntas deben aparecer primero por prioridad comercial?", ["precios", "horarios", "cómo comprar"]],
  ["¿Qué palabras o situaciones deben activar redirección inmediata a humano?", ["quiero pagar", "reclamo", "hablar con asesor"]],
  ["¿Qué mensaje debe mostrarse cuando el bot no tenga una respuesta?", ["No tengo esa información aún", "Te paso con un asesor", "Déjame tomar tus datos"]],
  ["¿Qué campos son obligatorios y cuáles opcionales para no reducir la conversión?", ["nombre obligatorio", "teléfono obligatorio", "empresa opcional"]],
  ["¿Qué criterio define un lead de alta prioridad?", ["presupuesto aprobado", "compra esta semana", "empresa con más de 20 empleados"]],
  ["¿Qué etiquetas se usarán por origen, servicio de interés o etapa del embudo?", ["Instagram", "SEO", "cotización enviada"]],
  ["¿Qué conversaciones se deben asignar automáticamente por área o asesor?", ["ventas a Laura", "soporte a Mesa 1", "facturación a Admin"]],
  ["¿Qué horarios, ausencias o turnos deben reflejarse en la plataforma?", ["lunes a viernes 8-6", "sábado medio día", "festivos cerrado"]],
  ["¿Qué etiquetas indicarán estado comercial: nuevo, cotizado, ganado, perdido o soporte?", ["nuevo", "cotizado", "ganado"]],
  ["¿Cuál será la fuente oficial de verdad para precios, stock, políticas y catálogo?", ["Shopify", "Google Sheet maestro", "ERP Siigo"]],
  ["¿Qué temas tiene prohibido responder la IA?", ["diagnósticos médicos", "asesoría legal", "descuentos no autorizados"]],
  ["¿Qué datos del cliente no deben solicitarse por seguridad o privacidad?", ["contraseñas", "número de tarjeta", "documentos sensibles"]],
  ["¿Qué proceso manual consume más tiempo y debería automatizarse primero?", ["copiar leads a CRM", "actualizar stock", "enviar reportes diarios"]],
  ["¿Qué integración tendría mayor impacto económico inmediato?", ["carritos abandonados", "facturación automática", "alertas de stock bajo"]],
  ["¿Qué producto o servicio se impulsará con pauta este mes?", ["tratamiento estrella", "menú del día", "curso premium"]],
  ["¿Cuál es el presupuesto mínimo diario aprobado?", ["$20.000 COP/día", "$50.000 COP/día", "$100.000 COP/día"]],
  ["¿Qué comentarios o mensajes deben responderse con guion aprobado?", ["precio", "garantía", "quejas públicas"]],
  ["¿Qué porcentaje de leads se convierte hoy en venta?", ["5%", "12%", "1 de cada 10"]],
  ["¿En cuánto tiempo promedio cierra una venta después del primer contacto?", ["mismo día", "3 días", "2 semanas"]],
  ["¿Qué eventos deben enviarse a GA4 y plataformas de anuncios?", ["Lead", "Purchase", "WhatsAppClick"]],
  ["¿Qué productos o servicios no deben recibir pauta por baja rentabilidad?", ["producto agotado", "servicio sin margen", "línea descontinuada"]],
  ["¿Qué secuencia de correos debe recibir una persona después de descargar el recurso?", ["bienvenida", "caso de éxito", "oferta final"]],
  ["¿Qué segmentos necesitan mensajes diferentes?", ["clientes nuevos", "compradores recurrentes", "leads fríos"]],
  ["¿Qué métrica definirá si el lead magnet funciona: descargas, leads calificados o ventas?", ["tasa de conversión", "leads calificados", "ventas atribuidas"]],
  ["¿Qué canal genera mejores clientes actualmente y cuál solo genera visibilidad?", ["Google trae ventas", "Instagram trae alcance", "LinkedIn trae B2B"]],
  ["¿Cómo se registrará la fuente real de cada venta cerrada?", ["campo en CRM", "etiqueta WhatsApp", "UTM en formulario"]],
  ["¿Qué dashboard necesita dirección y cuál necesita el equipo operativo?", ["dirección: ROAS", "ventas: leads por asesor", "operación: stock crítico"]],
  ["¿La pieza será para publicación orgánica, anuncio pago o ambas?", ["post orgánico", "anuncio Meta", "ambas versiones"]],
  ["¿Debe incluir CTA, precio, promoción, fecha límite o QR?", ["Compra hoy", "$49.900", "QR de reserva"]],
  ["¿Qué formato exacto se entrega por cada red?", ["1080x1080", "1080x1920", "1200x628"]],
  ["¿Se requiere versión editable o solo archivos finales?", ["Canva editable", "PDF final", "PNG para publicar"]],
  ["¿Qué productos tienen mayor margen y deben destacarse visualmente?", ["plato premium", "combo familiar", "postre estrella"]],
  ["¿Qué platos o productos suelen agotarse y requieren actualización frecuente?", ["salmón", "postre del día", "menú ejecutivo"]],
  ["¿El QR se imprimirá en mesas, avisos, stickers o piezas de mostrador?", ["sticker en mesa", "aviso en caja", "volante de mostrador"]],
  ["¿El menú debe tener versión para impresión, móvil y redes?", ["PDF imprenta", "versión móvil", "story promocional"]],
  ["¿Cuántas personas necesitan tarjetas o firmas personalizadas?", ["3 vendedores", "8 asesores", "gerencia y soporte"]],
  ["¿La firma debe incluir redes, botones, aviso legal o enlace a WhatsApp?", ["botón WhatsApp", "LinkedIn", "aviso de confidencialidad"]],
  ["¿La imprenta exige sangrado, márgenes o formato específico?", ["sangrado 3 mm", "CMYK", "PDF/X-1a"]],
  ["¿La pieza será impresa, digital, exterior, interior o de empaque?", ["flyer impreso", "banner web", "etiqueta adhesiva"]],
  ["¿Qué proveedor final producirá o instalará la pieza?", ["imprenta local", "empresa de vallas", "proveedor de empaques"]],
  ["¿Qué restricciones legales, técnicas o de lectura aplican?", ["registro sanitario", "máximo 7 palabras", "tamaño mínimo de logo"]],
  ["¿Qué archivos finales necesita el proveedor: PDF, editable, vector, PNG o JPG?", ["PDF para imprenta", "AI editable", "PNG transparente"]],
  ["¿Qué fecha máxima de aprobación evita retrasar impresión, instalación o campaña?", ["viernes 3 p.m.", "48h antes", "lunes antes de impresión"]]
]);

const helpfulPatterns = [
  [/foto|fotograf|imagen|imágenes|video|videos|material visual|clips|locación/i, ["foto del local", "producto real", "video vertical"]],
  [/servicios o productos|productos o servicios|temas deben repetirse|producto o servicio final/i, ["servicio premium", "producto estrella", "tema educativo"]],
  [/categorías pilares|categorías si el proyecto|categorías del menú/i, ["guías", "casos de éxito", "promociones"]],
  [/términos de búsqueda|keywords|palabras clave|términos usan/i, ["dentista en Medellín", "menú QR", "camisetas personalizadas"]],
  [/idiomas|variantes regionales/i, ["español Colombia", "inglés EE. UU.", "español México"]],
  [/correo|email|teléfono|WhatsApp|dominio|hosting|URL|cuenta|credenciales|acceso|GA4|GTM|Pixel|Search Console|Business Manager|API|webhook|ERP|CRM|HubSpot|Sheets|Shopify|WordPress|WooCommerce/i, ["admin@empresa.com", "acceso administrador", "cuenta existente"]],
  [/formato|medida|tamaño|archivo|PDF|PNG|JPG|SVG|vector|editable|sangrado|margen|CMYK|RGB|HEX|tipografía|color/i, ["PDF final", "1080x1920", "CMYK"]],
  [/métrica|KPI|ROAS|CPA|CPC|CPL|conversión|evento|dashboard|reporte|Analytics|Looker/i, ["ROAS", "clic WhatsApp", "ventas cerradas"]],
  [/presupuesto|margen|ticket|inversión|precio|valor|rentabilidad|pauta/i, ["$50.000/día", "margen 40%", "ticket $200.000"]],
  [/stock|inventario|SKU|catálogo|variantes|feed|peso|dimensiones/i, ["SKU-001", "stock 30", "talla M"]],
  [/país|mercado|idioma|internacional|divisas|envíos internacionales/i, ["México", "España", "USD"]],
  [/lead magnet|secuencia|correo|segmentos|automatización|recordatorio|etiqueta|estado|pipeline/i, ["bienvenida", "lead caliente", "cotizado"]],
  [/plantilla|template|Meta|mensaje aprobado/i, ["confirmación de pedido", "recordatorio de cita", "cotización enviada"]],
  [/QR|menú|imprenta|empaque|etiqueta|valla|pendón|PPT|presentación|diapositivas|foil|barniz|relieve/i, ["QR en mesa", "PDF imprenta", "10 diapositivas"]],
  [/tono|voz|personalidad|formal|cercano|divertido|corporativo/i, ["formal", "cercano", "premium"]],
  [/canal|Instagram|Facebook|TikTok|LinkedIn|YouTube|Google|Meta/i, ["Instagram", "Google Ads", "LinkedIn"]],
  [/reclamo|crisis|reseña|reviews|comentario negativo|reputación/i, ["queja por demora", "reseña negativa", "respuesta pública"]],
  [/horario|turno|frecuencia|mensual|semanal|diario|tiempo real|fecha/i, ["lunes a viernes", "semanal", "tiempo real"]],
  [/proveedor|imprenta|transportadora|pasarela|Wompi|PSE|Nequi|Daviplata/i, ["Wompi", "Servientrega", "imprenta local"]]
];

const genericExampleSets = new Set([
  "opción principal; dato requerido; prioridad definida",
  "dato clave; pendiente; prioridad",
  "sitio web; WhatsApp; Google Sheets",
  "3 servicios; 10 productos; 2 aprobadores",
  "cliente molesto; sin stock; pago rechazado"
]);

function stripExamples(description) {
  return description.replace(/\s*\(Ejemplos:[^)]+\)\.?$/i, "").trim();
}

function getQuestionText(question) {
  return typeof question === "object" ? question.texto : question;
}

function shouldSkipBecauseObvious(text) {
  return /^¿(Cuenta|Tiene|Ya tiene|Existe|Debe|Se requiere|Requiere|Prefiere|Acepta|Los|Las)\b/i.test(text)
    && !/(API|webhook|GA4|GTM|Pixel|Business|CRM|ERP|Search Console|correo|WhatsApp|archivo|formato|plantilla|imprenta|QR|legal|consentimiento|pago|pasarela|stock|catálogo|inventario)/i.test(text);
}

function chooseExamples(text, group, plan) {
  if (exactExamples.has(text)) return exactExamples.get(text);
  if (shouldSkipBecauseObvious(text)) return null;

  const context = text;
  const rule = helpfulPatterns.find(([pattern]) => pattern.test(context));
  if (!rule) return null;
  return rule[1];
}

let withExamples = 0;
let withoutExamples = 0;

for (const plan of plans) {
  for (const group of plan.preguntasCliente) {
    for (const question of group.preguntas) {
      const text = getQuestionText(question);
      const base = stripExamples(question.descripcion || "");
      const examples = chooseExamples(text, group, plan);
      if (!examples || genericExampleSets.has(examples.join("; "))) {
        question.descripcion = base;
        withoutExamples++;
      } else {
        question.descripcion = `${base} (Ejemplos: ${examples[0]}; ${examples[1]}; ${examples[2]}.)`;
        withExamples++;
      }
    }
  }
}

fs.writeFileSync(file, `const SUBLIMAWEB_PLANS = ${JSON.stringify(plans, null, 2)};\n`, "utf8");
console.log(JSON.stringify({ planes: plans.length, conEjemplos: withExamples, sinEjemplos: withoutExamples }, null, 2));
