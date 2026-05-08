const fs = require("node:fs");
const path = require("node:path");

const outputDir = path.join(__dirname, "..", "build", "recomendaciones-docx");
const outputFile = path.join(__dirname, "..", "recomendaciones-preguntas-sublimaweb.docx");

const recommendations = [
  {
    categoria: "Diseño Web",
    nivel: "Nivel 1",
    nombre: "Landing Page Express",
    descripcion: "Anexar preguntas que ayuden a que una landing corta tenga más precisión comercial, sin volverla un proyecto largo.",
    preguntas: [
      "¿Quién es el público objetivo principal de esta landing: edad, ciudad, necesidad y nivel de urgencia?",
      "¿Qué objeción principal tiene el cliente antes de tomar acción?",
      "¿Tiene 2 o 3 referencias visuales de landing pages o marcas que le gusten?",
      "¿Quién aprobará textos, diseño y publicación final?",
      "¿Desea medir clics en WhatsApp, envíos de formulario o visitas como evento de conversión?"
    ]
  },
  {
    categoria: "Diseño Web",
    nivel: "Nivel 2",
    nombre: "Web Corporativa Estándar",
    descripcion: "Reforzar estrategia, aprobación y medición básica para que el sitio no quede solo como presencia institucional.",
    preguntas: [
      "¿Cuál es el objetivo principal del sitio: confianza, cotizaciones, llamadas, tráfico o posicionamiento local?",
      "¿Qué 3 servicios o productos deben tener prioridad visual en la página de inicio?",
      "¿Qué marcas o sitios web sirven como referencia estética y cuáles se deben evitar?",
      "¿Qué acción debe realizar el visitante al terminar de revisar cada página?",
      "¿Quién aprobará contenidos, estructura de páginas y lanzamiento?"
    ]
  },
  {
    categoria: "Diseño Web",
    nivel: "Nivel 3",
    nombre: "Web Pro & Performance",
    descripcion: "Añadir preguntas de negocio y seguimiento para que la optimización técnica se conecte con ventas y decisiones.",
    preguntas: [
      "¿Cuál es el ticket promedio o valor estimado de una conversión generada por la web?",
      "¿Qué eventos deben configurarse como conversiones principales en GA4?",
      "¿Existe Google Tag Manager instalado o se debe configurar desde cero?",
      "¿Quién validará la información técnica o especializada de los contenidos?",
      "¿Qué reporte espera revisar al final de los primeros 30 días de soporte?"
    ]
  },
  {
    categoria: "Diseño Web",
    nivel: "Nivel 4",
    nombre: "E-commerce Starter",
    descripcion: "Sumar preguntas de operación comercial y marketing para evitar una tienda lista técnicamente, pero débil para vender.",
    preguntas: [
      "¿Cuál es el producto o categoría prioritaria para lanzar primero?",
      "¿Qué margen aproximado tienen los productos principales?",
      "¿Qué canales traerán tráfico a la tienda: redes, pauta, SEO, WhatsApp o email?",
      "¿Quién gestionará reseñas, cambios, garantías y reclamos?",
      "¿Qué fotos o productos requieren prioridad para la carga inicial?"
    ]
  },
  {
    categoria: "Diseño Web",
    nivel: "Nivel 5",
    nombre: "E-commerce Scale & Custom",
    descripcion: "Complementar con gobierno de datos, reportes y capacidad operativa para proyectos de escala real.",
    preguntas: [
      "¿Qué KPIs ejecutivos deben verse en reportes: ventas, stock, margen, categoría o región?",
      "¿Qué sistemas tienen API, webhooks o documentación técnica disponible?",
      "¿Existe una persona técnica del cliente responsable de aprobar integraciones?",
      "¿Qué nivel de actualización requiere cada dato: tiempo real, por horas o diario?",
      "¿Qué SLA o tiempos de respuesta espera para incidencias críticas?"
    ]
  },
  {
    categoria: "Estrategia y Posicionamiento",
    nivel: "Nivel 1",
    nombre: "Kit de Branding Básico",
    descripcion: "Agregar preguntas de aplicación práctica para que el logo y sistema visual funcionen en canales reales.",
    preguntas: [
      "¿Dónde se usará primero la identidad: redes, web, empaque, papelería o local físico?",
      "¿Qué formatos necesita con mayor urgencia después del logo?",
      "¿Quién será la persona responsable de aprobar la propuesta final?",
      "¿Hay colores, símbolos o estilos que la marca no debe usar?",
      "¿Qué competidores se deben evitar para no parecer una copia?"
    ]
  },
  {
    categoria: "Estrategia y Posicionamiento",
    nivel: "Nivel 2",
    nombre: "SEO Local & Auditoría",
    descripcion: "Fortalecer la captura de señales locales, reputación y activos visuales para mejorar la ficha y el sitio.",
    preguntas: [
      "¿Qué servicios o productos tienen mejor margen y deben priorizarse en Google?",
      "¿Tiene fotografías reales del local, equipo, productos o trabajos realizados?",
      "¿Cuál será el proceso interno para solicitar reseñas a clientes satisfechos?",
      "¿Quién responderá reseñas negativas o preguntas públicas en Google?",
      "¿Qué competidores locales aparecen hoy por encima en Google Maps?"
    ]
  },
  {
    categoria: "Estrategia y Posicionamiento",
    nivel: "Nivel 3",
    nombre: "SEO de Contenidos & On-Page",
    descripcion: "Añadir preguntas de conversión, autoridad y validación para que el contenido no solo atraiga visitas.",
    preguntas: [
      "¿Qué producto o servicio final debe impulsar cada bloque de contenidos?",
      "¿Qué lead magnet o incentivo puede capturar correos o conversaciones desde el blog?",
      "¿Qué casos, cifras, certificaciones o testimonios demuestran autoridad?",
      "¿Quién revisará que los artículos sean técnicamente correctos?",
      "¿Qué artículos deberían enlazar hacia páginas comerciales prioritarias?"
    ]
  },
  {
    categoria: "Estrategia y Posicionamiento",
    nivel: "Nivel 4",
    nombre: "Identidad de Marca Integral",
    descripcion: "Complementar la entrevista con puntos de contacto, crisis y despliegue interno de la marca.",
    preguntas: [
      "¿Qué áreas internas usarán el manual: ventas, atención, marketing, diseño o dirección?",
      "¿Qué materiales existentes deben actualizarse con la nueva identidad?",
      "¿Qué canales requieren guía específica de tono: WhatsApp, email, redes, web o punto físico?",
      "¿Qué situaciones de crisis o reclamo ocurren con más frecuencia?",
      "¿Quién será responsable de custodiar y compartir el manual dentro de la empresa?"
    ]
  },
  {
    categoria: "Estrategia y Posicionamiento",
    nivel: "Nivel 5",
    nombre: "Authority Growth & Global SEO",
    descripcion: "Añadir preguntas de capacidad comercial, PR y localización para sostener una estrategia internacional.",
    preguntas: [
      "¿Qué países puede atender comercial y logísticamente desde hoy?",
      "¿Qué términos cambian por país para nombrar el producto o servicio?",
      "¿Tiene voceros o expertos disponibles para entrevistas, menciones o colaboraciones?",
      "¿Qué medios, blogs o aliados serían estratégicos para conseguir autoridad?",
      "¿Qué reputación online negativa o menciones existentes deben monitorearse?"
    ]
  },
  {
    categoria: "IA y Automatización",
    nivel: "Nivel 1",
    nombre: "Chatbot FAQ Básico",
    descripcion: "Anexar preguntas de flujo, límites y mantenimiento para evitar que el bot básico prometa inteligencia que no tiene.",
    preguntas: [
      "¿Qué preguntas deben aparecer primero por prioridad comercial?",
      "¿Qué palabras o situaciones deben activar redirección inmediata a humano?",
      "¿Quién actualizará las FAQ cuando cambien horarios, precios o servicios?",
      "¿Qué mensaje debe mostrarse cuando el bot no tenga una respuesta?",
      "¿Qué horario de atención humana debe informar el bot?"
    ]
  },
  {
    categoria: "IA y Automatización",
    nivel: "Nivel 2",
    nombre: "Automatización de Leads",
    descripcion: "Mejorar calidad de datos, seguimiento y responsabilidad comercial para que la automatización no termine en una lista abandonada.",
    preguntas: [
      "¿Qué campos son obligatorios y cuáles opcionales para no reducir la conversión?",
      "¿Qué criterio define un lead de alta prioridad?",
      "¿Quién debe atender el lead después de la notificación interna?",
      "¿Qué pasa si el lead no responde después de 48 horas?",
      "¿Qué etiquetas se usarán por origen, servicio de interés o etapa del embudo?"
    ]
  },
  {
    categoria: "IA y Automatización",
    nivel: "Nivel 3",
    nombre: "WhatsApp API Business",
    descripcion: "Sumar preguntas de operación multiagente, plantillas y reportes para que la plataforma no sea solo instalación técnica.",
    preguntas: [
      "¿Qué conversaciones se deben asignar automáticamente por área o asesor?",
      "¿Qué horarios, ausencias o turnos deben reflejarse en la plataforma?",
      "¿Qué plantillas requieren aprobación inicial de Meta?",
      "¿Qué etiquetas indicarán estado comercial: nuevo, cotizado, ganado, perdido o soporte?",
      "¿Qué métricas debe revisar el líder del equipo cada semana?"
    ]
  },
  {
    categoria: "IA y Automatización",
    nivel: "Nivel 4",
    nombre: "Agente de Ventas con IA",
    descripcion: "Añadir preguntas de seguridad, fuentes de verdad y control de calidad para reducir respuestas erróneas.",
    preguntas: [
      "¿Cuál será la fuente oficial de verdad para precios, stock, políticas y catálogo?",
      "¿Qué temas tiene prohibido responder la IA?",
      "¿Qué datos del cliente no deben solicitarse por seguridad o privacidad?",
      "¿Quién revisará mensualmente conversaciones para mejorar el agente?",
      "¿Qué nivel de confianza exige una respuesta antes de escalar a humano?"
    ]
  },
  {
    categoria: "IA y Automatización",
    nivel: "Nivel 5",
    nombre: "Ecosistema de Automatización",
    descripcion: "Complementar auditoría con prioridades, riesgos y gobierno operativo para ordenar integraciones complejas.",
    preguntas: [
      "¿Qué proceso manual consume más tiempo y debería automatizarse primero?",
      "¿Qué integración tendría mayor impacto económico inmediato?",
      "¿Qué sistemas son críticos y no pueden fallar durante horario laboral?",
      "¿Quién aprueba cambios en flujos que afectan ventas, inventario o facturación?",
      "¿Qué documentación necesita cada área para operar sin depender del proveedor?"
    ]
  },
  {
    categoria: "Marketing Digital",
    nivel: "Nivel 1",
    nombre: "Presencia Social Básica",
    descripcion: "Añadir preguntas de contenido disponible, aprobación y aprendizaje mensual para que el paquete sea sostenible.",
    preguntas: [
      "¿Qué productos, servicios o temas deben repetirse mensualmente?",
      "¿Qué fechas comerciales o eventos del mes deben incluirse?",
      "¿Qué publicaciones anteriores tuvieron mejor respuesta?",
      "¿Qué temas no deben publicarse por política de marca?",
      "¿Quién entregará fotos o videos reales cada mes?"
    ]
  },
  {
    categoria: "Marketing Digital",
    nivel: "Nivel 2",
    nombre: "Growth Social & Ads",
    descripcion: "Reforzar pauta, contenido en video y comunidad para que el crecimiento sea medible y operable.",
    preguntas: [
      "¿Qué producto o servicio se impulsará con pauta este mes?",
      "¿Cuál es el presupuesto mínimo diario aprobado?",
      "¿Qué comentarios o mensajes deben responderse con guion aprobado?",
      "¿Qué preguntas frecuentes de comunidad pueden convertirse en contenido?",
      "¿Qué estilo de Reel no representa a la marca?"
    ]
  },
  {
    categoria: "Marketing Digital",
    nivel: "Nivel 3",
    nombre: "Performance & ROI",
    descripcion: "Anexar preguntas de trazabilidad comercial para conectar campañas con ventas reales y no solo leads.",
    preguntas: [
      "¿Qué porcentaje de leads se convierte hoy en venta?",
      "¿En cuánto tiempo promedio cierra una venta después del primer contacto?",
      "¿Qué equipo reportará ventas cerradas por campaña?",
      "¿Qué eventos deben enviarse a GA4 y plataformas de anuncios?",
      "¿Qué productos o servicios no deben recibir pauta por baja rentabilidad?"
    ]
  },
  {
    categoria: "Marketing Digital",
    nivel: "Nivel 4",
    nombre: "Estrategia Inbound 360",
    descripcion: "Sumar preguntas de nutrición, permisos y oferta final para que el inbound construya base propia útil.",
    preguntas: [
      "¿Qué secuencia de correos debe recibir una persona después de descargar el recurso?",
      "¿Qué objeciones debe resolver la secuencia antes de vender?",
      "¿Qué segmentos necesitan mensajes diferentes?",
      "¿Qué consentimiento legal debe aparecer en formularios?",
      "¿Qué métrica definirá si el lead magnet funciona: descargas, leads calificados o ventas?"
    ]
  },
  {
    categoria: "Marketing Digital",
    nivel: "Nivel 5",
    nombre: "Omnicanalidad & Data-Driven",
    descripcion: "Agregar preguntas de coordinación, atribución y capacidad operativa para una operación de canales múltiples.",
    preguntas: [
      "¿Qué canal genera mejores clientes actualmente y cuál solo genera visibilidad?",
      "¿Cómo se registrará la fuente real de cada venta cerrada?",
      "¿Qué decisiones puede tomar el account manager sin aprobación previa?",
      "¿Qué capacidad diaria tiene ventas para atender leads nuevos?",
      "¿Qué dashboard necesita dirección y cuál necesita el equipo operativo?"
    ]
  },
  {
    categoria: "Visuales Publicidad",
    nivel: "Nivel 1",
    nombre: "Piezas para Redes",
    descripcion: "Añadir preguntas de adaptación y aprobación rápida para piezas que suelen tener entregas cortas.",
    preguntas: [
      "¿La pieza será para publicación orgánica, anuncio pago o ambas?",
      "¿Debe incluir CTA, precio, promoción, fecha límite o QR?",
      "¿Qué formato exacto se entrega por cada red?",
      "¿Quién aprueba en menos de 24 horas si la entrega es urgente?",
      "¿Se requiere versión editable o solo archivos finales?"
    ]
  },
  {
    categoria: "Visuales Publicidad",
    nivel: "Nivel 2",
    nombre: "Menús y Cartas",
    descripcion: "Complementar con operación, legibilidad y actualización para que el menú funcione en mesa y en digital.",
    preguntas: [
      "¿Qué productos tienen mayor margen y deben destacarse visualmente?",
      "¿Qué platos o productos suelen agotarse y requieren actualización frecuente?",
      "¿El QR se imprimirá en mesas, avisos, stickers o piezas de mostrador?",
      "¿El menú debe tener versión para impresión, móvil y redes?",
      "¿Quién valida ortografía, precios, alérgenos y categorías antes de arte final?"
    ]
  },
  {
    categoria: "Visuales Publicidad",
    nivel: "Nivel 3",
    nombre: "Papelería Corporativa",
    descripcion: "Añadir preguntas de uso real, producción por lotes y compatibilidad digital.",
    preguntas: [
      "¿Qué piezas se usarán físicamente y cuáles serán solo digitales?",
      "¿Cuántas personas necesitan tarjetas o firmas personalizadas?",
      "¿La firma debe incluir redes, botones, aviso legal o enlace a WhatsApp?",
      "¿La imprenta exige sangrado, márgenes o formato específico?",
      "¿Quién aprobará pruebas antes de impresión masiva?"
    ]
  },
  {
    categoria: "Visuales Publicidad",
    nivel: "Nivel 4",
    nombre: "Diseño Bajo Demanda",
    descripcion: "Reforzar contexto, soporte final y restricciones técnicas para piezas variadas de alto riesgo operativo.",
    preguntas: [
      "¿La pieza será impresa, digital, exterior, interior o de empaque?",
      "¿Qué proveedor final producirá o instalará la pieza?",
      "¿Qué restricciones legales, técnicas o de lectura aplican?",
      "¿Qué archivos finales necesita el proveedor: PDF, editable, vector, PNG o JPG?",
      "¿Qué fecha máxima de aprobación evita retrasar impresión, instalación o campaña?"
    ]
  }
];

function ensureCleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function paragraph(text, style) {
  const pStyle = style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : "";
  return `<w:p>${pStyle}<w:r><w:t xml:space="preserve">${xmlEscape(text)}</w:t></w:r></w:p>`;
}

function bullet(text) {
  return paragraph(`• ${text}`);
}

function buildDocumentXml() {
  const body = [];
  body.push(paragraph("Recomendaciones de Preguntas para Anexar", "Title"));
  body.push(paragraph("Sublimaweb", "Subtitle"));
  body.push(paragraph("Documento de análisis previo. No se anexó ninguna pregunta a la base del programa. Estas son sugerencias para revisar y aprobar."));

  let currentCategory = "";
  for (const item of recommendations) {
    if (item.categoria !== currentCategory) {
      currentCategory = item.categoria;
      body.push(paragraph(currentCategory, "Heading1"));
    }
    body.push(paragraph(`${item.nivel} — ${item.nombre}`, "Heading2"));
    body.push(paragraph("Descripción para guiarnos:", "Heading3"));
    body.push(paragraph(item.descripcion));
    body.push(paragraph("Preguntas que se pueden anexar:", "Heading3"));
    item.preguntas.forEach((question) => body.push(bullet(question)));
  }

  body.push("<w:sectPr><w:pgSz w:w=\"12240\" w:h=\"15840\"/><w:pgMar w:top=\"1440\" w:right=\"1440\" w:bottom=\"1440\" w:left=\"1440\" w:header=\"720\" w:footer=\"720\" w:gutter=\"0\"/></w:sectPr>");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>${body.join("")}</w:body>
</w:document>`;
}

function writeDocxParts() {
  ensureCleanDir(outputDir);
  fs.mkdirSync(path.join(outputDir, "_rels"), { recursive: true });
  fs.mkdirSync(path.join(outputDir, "word", "_rels"), { recursive: true });

  fs.writeFileSync(path.join(outputDir, "[Content_Types].xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`);

  fs.writeFileSync(path.join(outputDir, "_rels", ".rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

  fs.writeFileSync(path.join(outputDir, "word", "document.xml"), buildDocumentXml());
  fs.writeFileSync(path.join(outputDir, "word", "_rels", "document.xml.rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>`);

  fs.writeFileSync(path.join(outputDir, "word", "styles.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:rPr><w:b/><w:sz w:val="38"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Subtitle"><w:name w:val="Subtitle"/><w:rPr><w:i/><w:color w:val="0F766E"/><w:sz w:val="26"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:rPr><w:b/><w:color w:val="0F766E"/><w:sz w:val="30"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:rPr><w:b/><w:sz w:val="26"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:rPr><w:b/><w:color w:val="C2410C"/><w:sz w:val="23"/></w:rPr></w:style>
</w:styles>`);
}

writeDocxParts();
fs.rmSync(outputFile, { force: true });
console.log(outputDir);
console.log(outputFile);
