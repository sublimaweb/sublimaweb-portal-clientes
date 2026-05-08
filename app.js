// CONFIGURACIÓN DE SUPABASE
const SUPABASE_URL = 'https://hcevwgegxqhbcrzumnaj.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_Mq2Y-kny0fy8-OhN7j5RDA_bFvaH9ex';
// Inicializar cliente de Supabase usando el CDN
const supabaseClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const storageKey = "sublimaweb-plan-captures-v1";
const planList = document.querySelector("#planList");
const planDetail = document.querySelector("#planDetail");
const searchInput = document.querySelector("#searchInput");
const exportBtn = document.querySelector("#exportBtn");
const exportTxtBtn = document.querySelector("#exportTxtBtn");
const clearBtn = document.querySelector("#clearBtn");
const questionTemplate = document.querySelector("#questionTemplate");
const themeToggle = document.getElementById("themeToggle");

// ------------------------------------------------------------------
// LOGICA DE TEMA (CLARO/OSCURO)
// ------------------------------------------------------------------
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let currentTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', currentTheme);

if (themeToggle) {
    themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('theme', currentTheme);
        themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    });
}

// ------------------------------------------------------------------
// LOGICA MODO CLIENTE (REMOTO POR URL)
// ------------------------------------------------------------------
const urlParams = new URLSearchParams(window.location.search);
const clientPlanId = urlParams.get('plan');
const isClientMode = !!clientPlanId;

if (isClientMode) {
    document.querySelector('.sidebar').style.display = 'none';
    if(document.querySelector('.top-actions')) {
        document.querySelector('.top-actions').style.display = 'none';
    }
    document.querySelector('.layout').style.gridTemplateColumns = '1fr';
}

let selectedPlanId = isClientMode ? clientPlanId : SUBLIMAWEB_PLANS[0].id;
let captures = loadCaptures();

function loadCaptures() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    return {};
  }
}

function saveCaptures() {
  localStorage.setItem(storageKey, JSON.stringify(captures, null, 2));
}

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function getFilteredPlans() {
  const query = normalize(searchInput ? searchInput.value.trim() : "");
  if (!query) return SUBLIMAWEB_PLANS;

  return SUBLIMAWEB_PLANS.filter((plan) => {
    const haystack = normalize([
      plan.categoria,
      plan.nivel,
      plan.titulo,
      plan.precio || "",
      plan.descripcionCorta,
      ...plan.incluye,
      ...plan.preguntasCliente.flatMap((group) => [
        group.grupo,
        group.notaInterna,
        ...group.preguntas.map((question) => typeof question === "string" ? question : `${question.texto} ${question.descripcion || ""}`)
      ])
    ].join(" "));
    return haystack.includes(query);
  });
}

function renderPlanList() {
  if (isClientMode || !planList) return;

  const plans = getFilteredPlans();
  planList.innerHTML = "";

  if (!plans.some((plan) => plan.id === selectedPlanId) && plans[0]) {
    selectedPlanId = plans[0].id;
  }

  plans.forEach((plan) => {
    const button = document.createElement("button");
    button.className = `plan-button${plan.id === selectedPlanId ? " active" : ""}`;
    button.type = "button";
    button.innerHTML = `
      <small>${plan.categoria}</small>
      <strong>Nivel ${plan.nivel} · ${plan.titulo}</strong>
      <span>${plan.descripcionCorta}</span>
    `;
    button.addEventListener("click", () => {
      selectedPlanId = plan.id;
      render();
    });
    planList.append(button);
  });

  if (!plans.length) {
    planList.innerHTML = '<p class="status">No hay planes que coincidan con la búsqueda.</p>';
    planDetail.innerHTML = "";
  }
}

function fieldId(plan, groupIndex, questionIndex) {
  return `${plan.id}__${groupIndex}__${questionIndex}`;
}

function renderPlanDetail() {
  const plan = SUBLIMAWEB_PLANS.find((item) => item.id === selectedPlanId);
  if (!plan) return;

  const includeItems = plan.incluye.map((item) => `<li>${item}</li>`).join("");
  const pricePill = plan.precio ? `<span class="pill price">${plan.precio}</span>` : "";
  
  // HTML Formulario Cliente
  const clientInfoHTML = `
    <h2 class="section-title">Información del Cliente</h2>
    <div class="question-group" style="margin-bottom: 32px;">
      <div class="field">
        <label for="clienteNombre">Nombre Completo / Empresa *</label>
        <input type="text" id="clienteNombre" class="text-input" placeholder="Ej. Juan Pérez / Mi Empresa SAS" value="${captures[plan.id + '__nombre'] || ''}">
      </div>
      <div class="field" style="margin-top: 16px;">
        <label for="clienteTelefono">Teléfono / WhatsApp</label>
        <input type="tel" id="clienteTelefono" class="text-input" placeholder="Ej. +57 300 123 4567" value="${captures[plan.id + '__telefono'] || ''}">
      </div>
      <div class="field" style="margin-top: 16px;">
        <label for="clienteCorreo">Correo Electrónico *</label>
        <input type="email" id="clienteCorreo" class="text-input" placeholder="Ej. juan@empresa.com" value="${captures[plan.id + '__correo'] || ''}">
      </div>
    </div>
  `;

  planDetail.innerHTML = `
    <article class="plan-hero">
      <div class="plan-meta">
        <span class="pill">${plan.categoria}</span>
        <span class="pill">Nivel ${plan.nivel}</span>
        ${pricePill}
      </div>
      <h2>${plan.titulo}</h2>
      <p>${plan.descripcionCorta}</p>
    </article>

    <h2 class="section-title">Qué incluye</h2>
    <ul class="include-grid">${includeItems}</ul>

    ${clientInfoHTML}

    <h2 class="section-title">Cuestionario</h2>
    <div id="questionStack" class="question-stack"></div>

    <h2 class="section-title" style="margin-top: 40px;">Documentos Adjuntos</h2>
    <div class="question-group file-upload-panel">
      <div class="field">
        <label for="fileUpload">Sube un archivo (PDF, JPG, PNG)</label>
        <p class="question-description">Adjunta referencias, manual de marca, o documentos adicionales para este plan.</p>
        <input type="file" id="fileUpload" accept=".pdf, image/png, image/jpeg, image/jpg" class="file-input">
      </div>
    </div>

    <section class="capture-panel">
      <div class="capture-info">
        <h3>Estado</h3>
        <p class="status" id="saveStatus">Autoguardado activado.</p>
      </div>
      <button id="submitSupabaseBtn" class="button" type="button" style="background: var(--brand); color: white; border: none; font-size: 16px;">
        Enviar Datos a Base de Datos
      </button>
    </section>
  `;

  const stack = document.querySelector("#questionStack");
  plan.preguntasCliente.forEach((group, groupIndex) => {
    const fragment = questionTemplate.content.cloneNode(true);
    fragment.querySelector("h3").textContent = group.grupo;
    
    // Ocultar notas internas si estamos en vista de cliente remoto
    if (!isClientMode) {
        fragment.querySelector(".hint-button").style.display = 'flex';
        fragment.querySelector(".hint-panel").textContent = group.notaInterna;
    } else {
        fragment.querySelector(".hint-button").style.display = 'none';
        fragment.querySelector(".hint-panel").style.display = 'none';
    }

    const questionList = fragment.querySelector(".question-list");

    group.preguntas.forEach((question, questionIndex) => {
      const id = fieldId(plan, groupIndex, questionIndex);
      const value = captures[id] || "";
      const questionText = typeof question === "string" ? question : question.texto;
      const questionDescription = typeof question === "string" ? "" : question.descripcion;
      const field = document.createElement("div");
      field.className = "field";
      field.innerHTML = `
        <label for="${id}">${questionText}</label>
        ${questionDescription ? `<p class="question-description">${questionDescription}</p>` : ""}
        <textarea id="${id}" data-field-id="${id}" placeholder="Escribe tu respuesta aquí...">${value}</textarea>
      `;
      questionList.append(field);
    });

    stack.append(fragment);
  });

  // Eventos de Autoguardado Textareas
  document.querySelectorAll("textarea[data-field-id]").forEach((textarea) => {
    textarea.addEventListener("input", (event) => {
      captures[event.target.dataset.fieldId] = event.target.value;
      saveCaptures();
      showStatus("Guardado automático listo.");
    });
  });

  // Eventos Autoguardado Info Cliente
  const saveClientInfo = (e) => {
      captures[plan.id + '__' + e.target.id.replace('cliente', '').toLowerCase()] = e.target.value;
      saveCaptures();
  };
  document.getElementById('clienteNombre').addEventListener('input', saveClientInfo);
  document.getElementById('clienteTelefono').addEventListener('input', saveClientInfo);
  document.getElementById('clienteCorreo').addEventListener('input', saveClientInfo);

  const submitBtn = document.querySelector("#submitSupabaseBtn");
  if (submitBtn) {
    submitBtn.addEventListener("click", submitToSupabase);
  }
}

async function submitToSupabase() {
  const btn = document.querySelector("#submitSupabaseBtn");
  const nombre = document.getElementById('clienteNombre') ? document.getElementById('clienteNombre').value.trim() : '';
  const telefono = document.getElementById('clienteTelefono') ? document.getElementById('clienteTelefono').value.trim() : '';
  const correo = document.getElementById('clienteCorreo') ? document.getElementById('clienteCorreo').value.trim() : '';

  if (!nombre || !correo) {
      alert("Por favor completa al menos el Nombre y el Correo Electrónico.");
      document.getElementById('clienteNombre').focus();
      return;
  }

  const fileInput = document.querySelector("#fileUpload");
  const file = fileInput ? fileInput.files[0] : null;

  try {
    btn.textContent = "Subiendo...";
    btn.disabled = true;
    showStatus("Iniciando carga a la nube...");

    let fileUrl = null;

    if (file) {
      showStatus("Subiendo archivo adjunto...");
      const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
      const { data: uploadData, error: uploadError } = await supabaseClient
        .storage
        .from('archivos_clientes')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabaseClient
        .storage
        .from('archivos_clientes')
        .getPublicUrl(fileName);
      
      fileUrl = urlData.publicUrl;
    }

    showStatus("Guardando respuestas en la base de datos...");
    const plan = SUBLIMAWEB_PLANS.find((item) => item.id === selectedPlanId);
    
    let respuestasFormateadas = [];
    plan.preguntasCliente.forEach((group, groupIndex) => {
      group.preguntas.forEach((question, questionIndex) => {
        const id = fieldId(plan, groupIndex, questionIndex);
        const questionText = typeof question === "string" ? question : question.texto;
        respuestasFormateadas.push({
          grupo: group.grupo,
          pregunta: questionText,
          respuesta: captures[id] || "No respondido"
        });
      });
    });

    const { data: insertData, error: insertError } = await supabaseClient
      .from('capturas_planes')
      .insert([
        {
          plan_id: plan.id,
          plan_nombre: plan.titulo,
          nombre_cliente: nombre,
          telefono_cliente: telefono,
          correo_cliente: correo,
          respuestas: respuestasFormateadas,
          archivo_adjunto_url: fileUrl,
          fecha_captura: new Date().toISOString()
        }
      ]);

    if (insertError) throw insertError;

    showStatus("¡Datos enviados exitosamente!");
    alert("La información ha sido enviada con éxito. ¡Gracias!");
    
    if (fileInput) fileInput.value = "";

    // Limpiar el formulario luego del envío
    clearCurrentPlan();
    
  } catch (error) {
    console.error("Error al enviar a Supabase:", error);
    showStatus("Error al guardar. Revisa la consola.");
    alert("Hubo un error al enviar los datos: " + error.message);
  } finally {
    btn.textContent = "Enviar Datos a Base de Datos";
    btn.disabled = false;
  }
}

function showStatus(message) {
  const status = document.querySelector("#saveStatus");
  if (status) status.textContent = message;
}

function exportTxt() {
  const plan = SUBLIMAWEB_PLANS.find((item) => item.id === selectedPlanId);
  if (!plan) return;

  const nombre = captures[plan.id + '__nombre'] || 'N/A';
  const telefono = captures[plan.id + '__telefono'] || 'N/A';
  const correo = captures[plan.id + '__correo'] || 'N/A';

  let txtContent = `=================================================\n`;
  txtContent += ` CLIENTE: ${nombre}\n`;
  txtContent += ` CORREO: ${correo} | TELEFONO: ${telefono}\n`;
  txtContent += ` PLAN: ${plan.titulo.toUpperCase()}\n`;
  txtContent += ` FECHA: ${new Date().toLocaleString()}\n`;
  txtContent += `=================================================\n\n`;

  plan.preguntasCliente.forEach((group, groupIndex) => {
    txtContent += `--- ${group.grupo.toUpperCase()} ---\n\n`;
    group.preguntas.forEach((question, questionIndex) => {
      const id = fieldId(plan, groupIndex, questionIndex);
      const questionText = typeof question === "string" ? question : question.texto;
      const val = captures[id] || "(Sin respuesta)";
      
      txtContent += `Pregunta: ${questionText}\n`;
      txtContent += `Respuesta: ${val}\n\n`;
    });
  });

  const blob = new Blob([txtContent], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sublimaweb_${plan.id}_captura.txt`;
  link.click();
  URL.revokeObjectURL(url);
  showStatus("Archivo TXT exportado.");
}

function exportCaptures() {
  const payload = {
    marca: "Sublimaweb",
    fechaExportacion: new Date().toISOString(),
    planes: SUBLIMAWEB_PLANS.map((plan) => ({
      categoria: plan.categoria,
      nivel: plan.nivel,
      titulo: plan.titulo,
      cliente: {
          nombre: captures[plan.id + '__nombre'] || '',
          telefono: captures[plan.id + '__telefono'] || '',
          correo: captures[plan.id + '__correo'] || ''
      },
      respuestas: plan.preguntasCliente.map((group, groupIndex) => ({
        grupo: group.grupo,
        preguntas: group.preguntas.map((question, questionIndex) => ({
          pregunta: typeof question === "string" ? question : question.texto,
          respuesta: captures[fieldId(plan, groupIndex, questionIndex)] || ""
        }))
      }))
    }))
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "sublimaweb-captura-cliente.json";
  link.click();
  URL.revokeObjectURL(url);
  showStatus("Archivo JSON exportado.");
}

function clearCurrentPlan() {
  const plan = SUBLIMAWEB_PLANS.find((item) => item.id === selectedPlanId);
  if (!plan) return;

  plan.preguntasCliente.forEach((group, groupIndex) => {
    group.preguntas.forEach((_, questionIndex) => {
      delete captures[fieldId(plan, groupIndex, questionIndex)];
    });
  });
  
  delete captures[plan.id + '__nombre'];
  delete captures[plan.id + '__telefono'];
  delete captures[plan.id + '__correo'];

  saveCaptures();
  render();
  showStatus("Captura limpiada.");
}

function render() {
  renderPlanList();
  renderPlanDetail();
}

if(searchInput) searchInput.addEventListener("input", render);
if(exportBtn) exportBtn.addEventListener("click", exportCaptures);
if (exportTxtBtn) exportTxtBtn.addEventListener("click", exportTxt);
if(clearBtn) clearBtn.addEventListener("click", clearCurrentPlan);

render();
