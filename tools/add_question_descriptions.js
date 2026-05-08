const fs = require("node:fs");
const vm = require("node:vm");

const file = "plans.js";
const source = fs.readFileSync(file, "utf8");
const plans = vm.runInNewContext(`${source}; SUBLIMAWEB_PLANS`, {});

const exactDescriptions = new Map([
  ["Nombre y actividad del negocio", "Permite entender qué hace la empresa, en qué mercado compite y cómo debe presentarse de forma clara ante el cliente final."],
  ["Objetivo principal de la landing page", "Define la acción central que debe lograr la página para orientar estructura, textos, diseño y llamadas a la acción."],
  ["Producto o servicio específico que ofrece", "Aterriza la oferta principal para evitar mensajes dispersos y enfocar la comunicación en lo que realmente se quiere vender o captar."],
  ["Problema que resuelve y propuesta de valor única", "Ayuda a explicar el beneficio principal de forma convincente y diferenciada frente a otras opciones del mercado."],
  ["¿Desea medir clics en WhatsApp, envíos de formulario o visitas como evento de conversión?", "Aclara qué acciones deben registrarse como resultados para medir si la landing realmente está generando oportunidades."],
  ["¿Ya tiene dominio comprado?", "Confirma si ya existe una dirección web disponible o si será necesario adquirirla antes de publicar."],
  ["¿Cuenta con hosting contratado?", "Permite saber si ya existe un servidor disponible para publicar el sitio o si debe contratarse uno."],
  ["Notas adicionales del cliente, acuerdos, contexto importante, riesgos, pendientes o información que no encaja en las preguntas anteriores", "Usa este campo para registrar cualquier dato libre que no pertenezca a una pregunta específica: acuerdos, pendientes, riesgos, aprobaciones verbales o contexto adicional."],
  ["¿Quién aprobará textos, diseño y publicación final?", "Identifica al responsable real de aprobación para evitar retrasos, cambios contradictorios o autorizaciones informales."],
  ["¿Quién aprobará contenidos, estructura de páginas y lanzamiento?", "Define quién tiene autoridad final sobre contenido, navegación y salida en vivo del sitio."],
  ["¿Quién será la persona responsable de aprobar la propuesta final?", "Evita rondas de revisión abiertas dejando claro quién decide la versión definitiva."],
  ["¿Quién validará la información técnica o especializada de los contenidos?", "Necesario cuando el contenido requiere precisión profesional, legal, médica, técnica o comercial."],
  ["¿Quién revisará que los artículos sean técnicamente correctos?", "El cliente debe validar exactitud de industria; Sublimaweb estructura el contenido para SEO y conversión."],
  ["¿Quién actualizará las FAQ cuando cambien horarios, precios o servicios?", "Define mantenimiento futuro para que el bot no responda información desactualizada."],
  ["¿Quién debe atender el lead después de la notificación interna?", "Aclara responsabilidad comercial para que la automatización no termine en leads sin seguimiento."],
  ["¿Quién revisará mensualmente conversaciones para mejorar el agente?", "Permite detectar errores, nuevas preguntas frecuentes y oportunidades de optimización del agente."],
  ["¿Quién aprueba cambios en flujos que afectan ventas, inventario o facturación?", "Los cambios en automatizaciones críticas deben tener responsable autorizado para evitar errores operativos."],
  ["¿Quién entregará fotos o videos reales cada mes?", "Sin responsable de material visual, el contenido puede terminar dependiendo de stock o piezas genéricas."],
  ["¿Quién valida ortografía, precios, alérgenos y categorías antes de arte final?", "La validación final evita reimpresiones o errores sensibles en información comercial y legal."],
  ["¿Quién aprobará pruebas antes de impresión masiva?", "Evita producir lotes completos con errores de datos, color, márgenes o acabados."],
  ["¿Quién aprueba en menos de 24 horas si la entrega es urgente?", "En entregas rápidas, el aprobador debe estar disponible para no romper el plazo."],
  ["¿Cuál será la fuente oficial de verdad para precios, stock, políticas y catálogo?", "Define de dónde toma la IA la información válida para reducir respuestas contradictorias o inventadas."],
  ["¿Qué temas tiene prohibido responder la IA?", "Marca límites para asuntos legales, médicos, financieros, sensibles o fuera del alcance comercial."],
  ["¿Qué datos del cliente no deben solicitarse por seguridad o privacidad?", "Protege información sensible y ayuda a cumplir buenas prácticas de privacidad."],
  ["¿Qué sistemas son críticos y no pueden fallar durante horario laboral?", "Identifica procesos que requieren más cuidado, monitoreo o ventanas especiales de mantenimiento."],
  ["¿Qué proceso manual consume más tiempo y debería automatizarse primero?", "Ayuda a priorizar automatizaciones por impacto operativo y retorno rápido."],
  ["¿Qué integración tendría mayor impacto económico inmediato?", "Ordena el proyecto por valor de negocio, no solo por complejidad técnica."],
  ["¿Qué canal genera mejores clientes actualmente y cuál solo genera visibilidad?", "Distingue canales de venta real frente a canales de alcance para asignar presupuesto con criterio."],
  ["¿Cómo se registrará la fuente real de cada venta cerrada?", "La atribución final permite optimizar campañas hacia ingresos reales, no solo clics o leads."],
  ["¿Qué dashboard necesita dirección y cuál necesita el equipo operativo?", "Dirección suele necesitar KPIs ejecutivos; operación necesita datos accionables del día a día."],
  ["¿La pieza será para publicación orgánica, anuncio pago o ambas?", "El uso final cambia el formato, copy, CTA, restricciones y posibles adaptaciones."],
  ["¿Se requiere versión editable o solo archivos finales?", "Define si se entregan archivos listos para publicar/imprimir o plantillas editables para uso interno."],
  ["¿Qué archivos finales necesita el proveedor: PDF, editable, vector, PNG o JPG?", "Evita retrabajo al preparar desde el inicio los formatos técnicos que usará imprenta, web o proveedor."]
]);

const rules = [
  [/público objetivo|audiencia|buyer persona|a quién le hablamos|cliente ideal/i, "Sirve para adaptar tono, diseño, oferta y mensajes a la persona que realmente debe comprar o contactar."],
  [/objetivo|meta principal|prioridad|acción debe realizar|CTA|llamada a la acción/i, "Aclara qué resultado se busca para que el diseño, el copy y la estructura empujen hacia una acción concreta."],
  [/propuesta de valor|problema que resuelve|diferencia|diferenciación|única/i, "Ayuda a expresar por qué elegir esta marca y no otra, evitando mensajes genéricos."],
  [/objeción|objeciones/i, "Permite anticipar dudas del cliente y responderlas dentro del contenido, flujo o pieza antes de que frenen la conversión."],
  [/referencias|moodboard|ejemplos|estilo|competidores|marcas|sitios web/i, "Alinea expectativas visuales y estratégicas, reduciendo retrabajos y cambios por gusto subjetivo."],
  [/logo|logotipo|manual de marca|colores|tipografías|identidad|brandbook/i, "Define los activos visuales necesarios para mantener coherencia y evitar diseños improvisados."],
  [/foto|fotografía|fotos|videos|material visual|clips|RAW|cámara|locación/i, "Determina si se puede trabajar con material auténtico o si será necesario usar stock, producir contenido o retocar imágenes."],
  [/correo|email|teléfono|WhatsApp|número|contacto/i, "Dato operativo indispensable para configurar formularios, botones, firmas, notificaciones o canales de atención sin errores."],
  [/dominio|hosting|web|sitio|CMS|WordPress|Shopify|backend|landing/i, "Permite validar infraestructura, accesos y viabilidad técnica antes de prometer implementación o publicación."],
  [/acceso|credenciales|administrador|Business Manager|Search Console|GA4|Tag Manager|Pixel|cuenta activa/i, "Confirma si se puede ejecutar la configuración técnica sin bloqueos por permisos o cuentas incompletas."],
  [/medir|métrica|KPI|evento|conversiones|ROAS|CPC|CPL|CPA|reporte|dashboard|Looker|Analytics/i, "Define cómo se evaluará el resultado y qué datos se deben configurar o revisar."],
  [/ticket|margen|presupuesto|inversión|rentable|ventas|valor estimado/i, "Conecta la estrategia con números reales para saber si una acción puede ser rentable."],
  [/lead|prospecto|CRM|pipeline|HubSpot|Sheets|base de datos|campos/i, "Ordena la captura y seguimiento de prospectos para que la información sea útil para ventas."],
  [/seguimiento|recordatorio|24|48|secuencia|bienvenida/i, "Define qué comunicación automática se envía después del primer contacto y cuándo debe detenerse."],
  [/reseñas|reviews|reputación|comentarios negativos|crisis/i, "Aclara cómo se gestionará la confianza pública y quién responde situaciones sensibles."],
  [/legal|política|datos personales|Habeas|GDPR|consentimiento|términos|privacidad|disclaimer/i, "Ayuda a cumplir requisitos legales y a evitar capturar o publicar información sin autorización."],
  [/catálogo|producto|SKU|stock|inventario|variantes|categoría|feed/i, "Define estructura de productos, disponibilidad y reglas para carga, filtros, pauta o respuestas automáticas."],
  [/pasarela|PSE|Nequi|Daviplata|tarjetas|pago|divisas/i, "Valida si el negocio puede cobrar correctamente y qué requisitos técnicos o legales faltan."],
  [/envío|logística|garantía|cambios|devoluciones|transportadora/i, "Aterriza la operación posterior a la venta para evitar promesas que el negocio no pueda cumplir."],
  [/ERP|API|webhooks|integración|sistema|Siigo|Alegra|SAP|World Office|Defontana/i, "Permite estimar complejidad técnica, dependencias y viabilidad de automatizaciones o sincronizaciones."],
  [/frecuencia|cada cuánto|tiempo real|diario|por horas|mensual|semanal|quincenal/i, "Define ritmo de actualización, publicación, revisión o mantenimiento, lo que impacta carga operativa."],
  [/plantilla|template|Meta|aprobación inicial/i, "Necesario para mensajes o diseños reutilizables que deben cumplir políticas, formatos o aprobaciones previas."],
  [/tono|personalidad|voz|formal|casual|corporativo|cercano|emojis/i, "Guía cómo debe hablar la marca para sonar consistente en textos, bots, redes y atención."],
  [/menú|submenú|opciones|FAQ|preguntas frecuentes/i, "Organiza la experiencia del usuario para que encuentre respuestas rápido y con menos fricción."],
  [/humano|asesor|handoff|escalar|transferir|redirección/i, "Define cuándo una automatización debe dejar de responder y pasar a una persona real."],
  [/horario|turno|ausencia|departamento|área/i, "Ayuda a configurar atención, asignaciones y expectativas según disponibilidad real del equipo."],
  [/etiqueta|estado|clasificar|origen|etapa/i, "Permite ordenar conversaciones, leads o tareas para seguimiento y reportes posteriores."],
  [/contenido|copy|texto|artículo|blog|H1|H2|H3|keyword|SEO/i, "Aclara qué información se necesita producir, validar u optimizar para publicar con intención estratégica."],
  [/lead magnet|descargar|recurso|ebook|checklist|guía|mini-curso/i, "Define el incentivo que motiva al usuario a dejar sus datos y entrar al embudo."],
  [/enlace|link|página comercial|indexación/i, "Ayuda a conectar contenido informativo con páginas que generan conversión o posicionamiento."],
  [/país|internacional|México|España|EE. UU.|idioma|mercado/i, "Aterriza la expansión por región, lenguaje, logística y capacidad real de venta."],
  [/PR|vocero|medio|blog|autoridad|menciones/i, "Identifica activos de relaciones públicas y autoridad para crecer en reputación y enlaces."],
  [/canal|TikTok|LinkedIn|YouTube|Meta|Google|Instagram|Facebook/i, "Define dónde se ejecutará la acción y cómo debe adaptarse el contenido o la pauta a cada plataforma."],
  [/pauta|anuncio|Ads|campaña|presupuesto mínimo|segmentación|remarketing|lookalike/i, "Sirve para configurar campañas pagas con objetivos, audiencias y presupuesto claros."],
  [/Reel|video|audiovisual|subtítulos/i, "Define el tipo de producción, material base y estilo requerido para formatos de video corto."],
  [/comunidad|comentarios|mensajes directos|responder/i, "Aterriza la carga de community management y evita respuestas improvisadas."],
  [/calendario|fechas|eventos|días|horarios|publicar/i, "Ordena tiempos de producción, aprobación y publicación para cumplir el calendario."],
  [/QR|menú digital|alojará|actualizará precios/i, "Asegura que el menú digital tenga destino estable, mantenimiento claro y acceso fácil para el usuario."],
  [/imprenta|impresión|sangrado|márgenes|gramaje|acabado|foil|barniz|relieve|laminado|stamping/i, "Recoge especificaciones técnicas para evitar errores costosos en producción física."],
  [/tarjeta|firma|papelería|sobres|carpetas|membretada/i, "Define piezas corporativas, datos variables y usos para mantener coherencia profesional."],
  [/empaque|etiqueta|nutricional|código de barras|envase|advertencia/i, "Evita errores legales o de producción en piezas que deben ajustarse a medidas y normativas."],
  [/valla|pendón|distancia|velocidad|exterior|interior/i, "Define legibilidad, jerarquía visual y cantidad de texto según el entorno de lectura."],
  [/PPT|presentación|diapositivas|proyector|dossier/i, "Aclara si la presentación se expondrá en vivo o se leerá individualmente, lo que cambia la densidad de texto."],
  [/archivo|PDF|PNG|JPG|SVG|vector|editable/i, "Define entregables finales y formatos para uso, edición, publicación o producción."],
  [/capacitación|documentación|transferencia|manual/i, "Asegura que el cliente pueda operar, mantener o entender el sistema después de la entrega."],
  [/SLA|incidencia|soporte|tiempos de respuesta/i, "Aclara expectativas de soporte, prioridad y respuesta ante problemas críticos."],
  [/responsable|quién|persona encargada|asistirá|participará|tomador de decisión/i, "Identifica responsables para aprobación, operación o seguimiento y evita decisiones dispersas."],
  [/qué temas no deben|prohibido|evitar|no debe/i, "Marca límites de marca, contenido o atención para prevenir errores de comunicación."],
  [/qué pasa si|cuando|casos|situaciones/i, "Define reglas de decisión ante escenarios específicos para evitar improvisación."],
  [/cuántos|cantidad|número/i, "Permite dimensionar alcance, tiempos y carga operativa del servicio."],
  [/dónde|de dónde/i, "Ubica origen, destino o contexto de uso para diseñar una solución adecuada."],
  [/cuál|qué/i, "Precisa una decisión clave del proyecto para convertir una idea general en una acción ejecutable."]
];

function describe(question, group, plan) {
  const text = typeof question === "object" ? question.texto : question;
  if (exactDescriptions.has(text)) return exactDescriptions.get(text);
  const context = `${text} ${group.grupo}`;
  const rule = rules.find(([pattern]) => pattern.test(context));
  if (rule) return rule[1];
  return "Sirve para aclarar el alcance, evitar supuestos y registrar la información necesaria para ejecutar este punto correctamente.";
}

for (const plan of plans) {
  for (const group of plan.preguntasCliente) {
    group.preguntas = group.preguntas.map((question) => {
      const texto = typeof question === "object" ? question.texto : question;
      return {
        texto,
        descripcion: describe(question, group, plan)
      };
    });
  }
}

fs.writeFileSync(file, `const SUBLIMAWEB_PLANS = ${JSON.stringify(plans, null, 2)};\n`, "utf8");
console.log(`Descripciones agregadas a ${plans.length} planes.`);
