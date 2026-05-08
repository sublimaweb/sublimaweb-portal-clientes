const fs = require("node:fs");
const vm = require("node:vm");

const file = "plans.js";
const source = fs.readFileSync(file, "utf8");
const plans = vm.runInNewContext(`${source}; SUBLIMAWEB_PLANS`, {});

const additions = {
  "landing-page-express": {
    "Información del negocio y oferta": [
      "¿Quién es el público objetivo principal de esta landing: edad, ciudad, necesidad y nivel de urgencia?",
      "¿Qué objeción principal tiene el cliente antes de tomar acción?"
    ],
    "Identidad de marca y activos visuales": [
      "¿Tiene 2 o 3 referencias visuales de landing pages o marcas que le gusten?"
    ],
    "Contacto y destino de leads": [
      "¿Desea medir clics en WhatsApp, envíos de formulario o visitas como evento de conversión?"
    ],
    "Dominio y hosting": [
      "¿Quién aprobará textos, diseño y publicación final?"
    ]
  },
  "web-corporativa-estandar": {
    "Mapa de contenidos y páginas": [
      "¿Cuál es el objetivo principal del sitio: confianza, cotizaciones, llamadas, tráfico o posicionamiento local?",
      "¿Qué 3 servicios o productos deben tener prioridad visual en la página de inicio?",
      "¿Qué acción debe realizar el visitante al terminar de revisar cada página?"
    ],
    "Material multimedia": [
      "¿Qué marcas o sitios web sirven como referencia estética y cuáles se deben evitar?"
    ],
    "Redes y administración": [
      "¿Quién aprobará contenidos, estructura de páginas y lanzamiento?"
    ]
  },
  "web-pro-performance": {
    "Medición y KPIs": [
      "¿Cuál es el ticket promedio o valor estimado de una conversión generada por la web?",
      "¿Qué eventos deben configurarse como conversiones principales en GA4?",
      "¿Existe Google Tag Manager instalado o se debe configurar desde cero?"
    ],
    "Gestión y estrategia del blog": [
      "¿Quién validará la información técnica o especializada de los contenidos?"
    ],
    "Alcance y revisiones": [
      "¿Qué reporte espera revisar al final de los primeros 30 días de soporte?"
    ]
  },
  "ecommerce-starter": {
    "Catálogo y matriz de productos": [
      "¿Cuál es el producto o categoría prioritaria para lanzar primero?",
      "¿Qué margen aproximado tienen los productos principales?"
    ],
    "Fotografía de producto": [
      "¿Qué fotos o productos requieren prioridad para la carga inicial?"
    ],
    "Logística y tarifas de envío": [
      "¿Qué canales traerán tráfico a la tienda: redes, pauta, SEO, WhatsApp o email?"
    ],
    "Gestión post-entrega": [
      "¿Quién gestionará reseñas, cambios, garantías y reclamos?"
    ]
  },
  "ecommerce-scale-custom": {
    "Origen de datos y sincronización": [
      "¿Qué sistemas tienen API, webhooks o documentación técnica disponible?",
      "¿Existe una persona técnica del cliente responsable de aprobar integraciones?"
    ],
    "Frecuencia y reglas de negocio": [
      "¿Qué nivel de actualización requiere cada dato: tiempo real, por horas o diario?"
    ],
    "Equipo interno y reportes": [
      "¿Qué KPIs ejecutivos deben verse en reportes: ventas, stock, margen, categoría o región?",
      "¿Qué SLA o tiempos de respuesta espera para incidencias críticas?"
    ]
  },
  "kit-branding-basico": {
    "Identidad y diferenciación": [
      "¿Dónde se usará primero la identidad: redes, web, empaque, papelería o local físico?",
      "¿Qué formatos necesita con mayor urgencia después del logo?",
      "¿Hay colores, símbolos o estilos que la marca no debe usar?"
    ],
    "Benchmark": [
      "¿Qué competidores se deben evitar para no parecer una copia?"
    ],
    "Objetivos de negocio": [
      "¿Quién será la persona responsable de aprobar la propuesta final?"
    ]
  },
  "seo-local-auditoria": {
    "Servicios o productos estrella": [
      "¿Qué servicios o productos tienen mejor margen y deben priorizarse en Google?"
    ],
    "Estado de Google Business Profile": [
      "¿Qué competidores locales aparecen hoy por encima en Google Maps?"
    ],
    "Reseñas y reputación": [
      "¿Cuál será el proceso interno para solicitar reseñas a clientes satisfechos?",
      "¿Quién responderá reseñas negativas o preguntas públicas en Google?"
    ],
    "Acceso técnico": [
      "¿Tiene fotografías reales del local, equipo, productos o trabajos realizados?"
    ]
  },
  "seo-contenidos-on-page": {
    "Lead magnet y conversión": [
      "¿Qué producto o servicio final debe impulsar cada bloque de contenidos?",
      "¿Qué lead magnet o incentivo puede capturar correos o conversaciones desde el blog?"
    ],
    "Autoridad y calidad EEAT": [
      "¿Qué casos, cifras, certificaciones o testimonios demuestran autoridad?",
      "¿Quién revisará que los artículos sean técnicamente correctos?"
    ],
    "Lead magnet y conversión": [
      "¿Qué artículos deberían enlazar hacia páginas comerciales prioritarias?"
    ]
  },
  "identidad-marca-integral": {
    "Entrevista estratégica": [
      "¿Qué áreas internas usarán el manual: ventas, atención, marketing, diseño o dirección?",
      "¿Quién será responsable de custodiar y compartir el manual dentro de la empresa?"
    ],
    "Viaje del cliente": [
      "¿Qué materiales existentes deben actualizarse con la nueva identidad?",
      "¿Qué canales requieren guía específica de tono: WhatsApp, email, redes, web o punto físico?"
    ],
    "Escenarios de crisis": [
      "¿Qué situaciones de crisis o reclamo ocurren con más frecuencia?"
    ]
  },
  "authority-growth-global-seo": {
    "Prioridad de mercados": [
      "¿Qué países puede atender comercial y logísticamente desde hoy?",
      "¿Qué términos cambian por país para nombrar el producto o servicio?"
    ],
    "Recursos propios y PR": [
      "¿Tiene voceros o expertos disponibles para entrevistas, menciones o colaboraciones?",
      "¿Qué medios, blogs o aliados serían estratégicos para conseguir autoridad?"
    ],
    "Link building y reputación": [
      "¿Qué reputación online negativa o menciones existentes deben monitorearse?"
    ]
  },
  "chatbot-faq-basico": {
    "Base de conocimiento FAQ": [
      "¿Qué preguntas deben aparecer primero por prioridad comercial?",
      "¿Quién actualizará las FAQ cuando cambien horarios, precios o servicios?"
    ],
    "Handoff a asesor humano": [
      "¿Qué palabras o situaciones deben activar redirección inmediata a humano?"
    ],
    "Tono, bienvenida y despedida": [
      "¿Qué mensaje debe mostrarse cuando el bot no tenga una respuesta?",
      "¿Qué horario de atención humana debe informar el bot?"
    ]
  },
  "automatizacion-leads": {
    "Protocolo de datos": [
      "¿Qué campos son obligatorios y cuáles opcionales para no reducir la conversión?",
      "¿Qué criterio define un lead de alta prioridad?"
    ],
    "Notificación interna": [
      "¿Quién debe atender el lead después de la notificación interna?"
    ],
    "Secuencia de seguimiento": [
      "¿Qué pasa si el lead no responde después de 48 horas?"
    ],
    "Origen de los leads": [
      "¿Qué etiquetas se usarán por origen, servicio de interés o etapa del embudo?"
    ]
  },
  "whatsapp-api-business": {
    "Capacidad y departamentos": [
      "¿Qué conversaciones se deben asignar automáticamente por área o asesor?",
      "¿Qué horarios, ausencias o turnos deben reflejarse en la plataforma?"
    ],
    "Plantillas de mensajes": [
      "¿Qué plantillas requieren aprobación inicial de Meta?"
    ],
    "Estados, etiquetas y KPIs": [
      "¿Qué etiquetas indicarán estado comercial: nuevo, cotizado, ganado, perdido o soporte?",
      "¿Qué métricas debe revisar el líder del equipo cada semana?"
    ]
  },
  "agente-ventas-ia": {
    "Catálogo y base de conocimiento": [
      "¿Cuál será la fuente oficial de verdad para precios, stock, políticas y catálogo?"
    ],
    "Tono y personalidad": [
      "¿Qué temas tiene prohibido responder la IA?",
      "¿Qué datos del cliente no deben solicitarse por seguridad o privacidad?"
    ],
    "CRM y registro de interacciones": [
      "¿Quién revisará mensualmente conversaciones para mejorar el agente?"
    ],
    "Escalamiento humano": [
      "¿Qué nivel de confianza exige una respuesta antes de escalar a humano?"
    ]
  },
  "ecosistema-automatizacion": {
    "Flujos complejos": [
      "¿Qué proceso manual consume más tiempo y debería automatizarse primero?",
      "¿Qué integración tendría mayor impacto económico inmediato?"
    ],
    "Auditoría de sistemas": [
      "¿Qué sistemas son críticos y no pueden fallar durante horario laboral?"
    ],
    "Consultoría mensual y SLA": [
      "¿Quién aprueba cambios en flujos que afectan ventas, inventario o facturación?"
    ],
    "Documentación y transferencia": [
      "¿Qué documentación necesita cada área para operar sin depender del proveedor?"
    ]
  },
  "presencia-social-basica": {
    "Objetivos estratégicos": [
      "¿Qué productos, servicios o temas deben repetirse mensualmente?",
      "¿Qué fechas comerciales o eventos del mes deben incluirse?",
      "¿Qué publicaciones anteriores tuvieron mejor respuesta?"
    ],
    "Negocio y marca": [
      "¿Qué temas no deben publicarse por política de marca?"
    ],
    "Contenido visual propio": [
      "¿Quién entregará fotos o videos reales cada mes?"
    ]
  },
  "growth-social-ads": {
    "Presupuesto y pauta publicitaria": [
      "¿Qué producto o servicio se impulsará con pauta este mes?",
      "¿Cuál es el presupuesto mínimo diario aprobado?"
    ],
    "Gestión de comunidad": [
      "¿Qué comentarios o mensajes deben responderse con guion aprobado?",
      "¿Qué preguntas frecuentes de comunidad pueden convertirse en contenido?"
    ],
    "Narrativa audiovisual": [
      "¿Qué estilo de Reel no representa a la marca?"
    ]
  },
  "performance-roi": {
    "Finanzas y objetivos reales": [
      "¿Qué porcentaje de leads se convierte hoy en venta?",
      "¿En cuánto tiempo promedio cierra una venta después del primer contacto?",
      "¿Qué productos o servicios no deben recibir pauta por baja rentabilidad?"
    ],
    "Gobernanza y reportes": [
      "¿Qué equipo reportará ventas cerradas por campaña?"
    ],
    "Infraestructura web y medición": [
      "¿Qué eventos deben enviarse a GA4 y plataformas de anuncios?"
    ]
  },
  "estrategia-inbound-360": {
    "Oferta de back-end y segmentación": [
      "¿Qué secuencia de correos debe recibir una persona después de descargar el recurso?",
      "¿Qué objeciones debe resolver la secuencia antes de vender?",
      "¿Qué segmentos necesitan mensajes diferentes?"
    ],
    "Base de datos y consentimiento": [
      "¿Qué consentimiento legal debe aparecer en formularios?"
    ],
    "Lead Magnet y propuesta de valor": [
      "¿Qué métrica definirá si el lead magnet funciona: descargas, leads calificados o ventas?"
    ]
  },
  "omnicanalidad-data-driven": {
    "Expansión de canales": [
      "¿Qué canal genera mejores clientes actualmente y cuál solo genera visibilidad?"
    ],
    "Capacidad comercial y respuesta": [
      "¿Cómo se registrará la fuente real de cada venta cerrada?",
      "¿Qué capacidad diaria tiene ventas para atender leads nuevos?"
    ],
    "Account manager y dinámica operativa": [
      "¿Qué decisiones puede tomar el account manager sin aprobación previa?"
    ],
    "Dashboards y cultura de datos": [
      "¿Qué dashboard necesita dirección y cuál necesita el equipo operativo?"
    ]
  },
  "piezas-para-redes": {
    "Objetivos de campaña": [
      "¿La pieza será para publicación orgánica, anuncio pago o ambas?",
      "¿Debe incluir CTA, precio, promoción, fecha límite o QR?"
    ],
    "Requisitos por plataforma": [
      "¿Qué formato exacto se entrega por cada red?",
      "¿Se requiere versión editable o solo archivos finales?"
    ],
    "Volumen y modelo de trabajo": [
      "¿Quién aprueba en menos de 24 horas si la entrega es urgente?"
    ]
  },
  "menus-y-cartas": {
    "Contenido del menú": [
      "¿Qué productos tienen mayor margen y deben destacarse visualmente?",
      "¿Qué platos o productos suelen agotarse y requieren actualización frecuente?",
      "¿Quién valida ortografía, precios, alérgenos y categorías antes de arte final?"
    ],
    "Menú digital y QR": [
      "¿El QR se imprimirá en mesas, avisos, stickers o piezas de mostrador?",
      "¿El menú debe tener versión para impresión, móvil y redes?"
    ]
  },
  "papeleria-corporativa": {
    "Alcance y piezas": [
      "¿Qué piezas se usarán físicamente y cuáles serán solo digitales?"
    ],
    "Lotes y firmas digitales": [
      "¿Cuántas personas necesitan tarjetas o firmas personalizadas?",
      "¿La firma debe incluir redes, botones, aviso legal o enlace a WhatsApp?"
    ],
    "Imprenta y producción física": [
      "¿La imprenta exige sangrado, márgenes o formato específico?",
      "¿Quién aprobará pruebas antes de impresión masiva?"
    ]
  },
  "diseno-bajo-demanda": {
    "Definición del requerimiento": [
      "¿La pieza será impresa, digital, exterior, interior o de empaque?",
      "¿Qué proveedor final producirá o instalará la pieza?"
    ],
    "Contenido y marca": [
      "¿Qué restricciones legales, técnicas o de lectura aplican?"
    ],
    "Flyers y brochures": [
      "¿Qué archivos finales necesita el proveedor: PDF, editable, vector, PNG o JPG?",
      "¿Qué fecha máxima de aprobación evita retrasar impresión, instalación o campaña?"
    ]
  }
};

const notesGroup = {
  grupo: "Notas adicionales",
  preguntas: [
    "Notas adicionales del cliente, acuerdos, contexto importante, riesgos, pendientes o información que no encaja en las preguntas anteriores"
  ],
  notaInterna: "Campo libre para registrar detalles complementarios del cliente o del proyecto. Úsalo para acuerdos, observaciones, riesgos, pendientes o decisiones tomadas durante la reunión."
};

function findPlan(id) {
  const plan = plans.find((item) => item.id === id);
  if (!plan) throw new Error(`Plan no encontrado: ${id}`);
  return plan;
}

function findGroup(plan, groupName) {
  const group = plan.preguntasCliente.find((item) => item.grupo === groupName);
  if (!group) throw new Error(`Grupo no encontrado en ${plan.id}: ${groupName}`);
  return group;
}

function pushUnique(group, questions) {
  for (const question of questions) {
    if (!group.preguntas.includes(question)) {
      group.preguntas.push(question);
    }
  }
}

for (const [planId, groups] of Object.entries(additions)) {
  const plan = findPlan(planId);
  for (const [groupName, questions] of Object.entries(groups)) {
    pushUnique(findGroup(plan, groupName), questions);
  }
}

for (const plan of plans) {
  const existingNotesIndex = plan.preguntasCliente.findIndex((group) => group.grupo === "Notas adicionales");
  if (existingNotesIndex >= 0) {
    plan.preguntasCliente.splice(existingNotesIndex, 1);
  }
  plan.preguntasCliente.push({ ...notesGroup, preguntas: [...notesGroup.preguntas] });
}

fs.writeFileSync(file, `const SUBLIMAWEB_PLANS = ${JSON.stringify(plans, null, 2)};\n`, "utf8");
console.log(`Planes actualizados: ${plans.length}`);
