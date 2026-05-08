// CONFIGURACIÓN DE SUPABASE
const SUPABASE_URL = 'https://hcevwgegxqhbcrzumnaj.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_Mq2Y-kny0fy8-OhN7j5RDA_bFvaH9ex';
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// LOGICA DE LOGIN SEGURO
const loginOverlay = document.getElementById("loginOverlay");
const loginBtn = document.getElementById("loginBtn");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("loginError");

// Credenciales simples (Admin)
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

loginBtn.addEventListener("click", () => {
    if (usernameInput.value === ADMIN_USER && passwordInput.value === ADMIN_PASS) {
        loginOverlay.style.opacity = "0";
        setTimeout(() => { loginOverlay.style.display = "none"; }, 300);
        loadData();
    } else {
        loginError.style.display = "block";
    }
});

// LOGICA DE TEMA (CLARO/OSCURO)
const themeToggle = document.getElementById("themeToggle");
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

let allData = [];

async function loadData() {
    const listEl = document.getElementById('dashList');
    
    // Obtenemos los datos ordenados por fecha de captura descendente
    const { data, error } = await supabaseClient
        .from('capturas_planes')
        .select('*')
        .order('fecha_captura', { ascending: false });

    if (error) {
        console.error(error);
        listEl.innerHTML = `<p class="status" style="color:var(--danger)">Error al cargar datos: ${error.message}</p>`;
        return;
    }
    
    allData = data;
    renderData(allData);
}

function renderData(items) {
    const listEl = document.getElementById('dashList');
    if (items.length === 0) {
        listEl.innerHTML = `<p class="status">No hay solicitudes registradas o que coincidan con la búsqueda.</p>`;
        return;
    }

    listEl.innerHTML = items.map(item => {
        const fecha = new Date(item.fecha_captura).toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' });
        
        return `
        <article class="question-group" style="padding: 24px;">
            <div style="display:flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px;">
                <div>
                    <h3 style="margin-bottom: 8px; font-size: 20px;">
                        ${item.nombre_cliente || 'Cliente Anónimo'} 
                        <span class="pill" style="margin-left: 8px; font-size: 12px; vertical-align: middle;">${item.plan_nombre}</span>
                    </h3>
                    <p class="question-description" style="font-size: 14px; margin-bottom: 4px;">
                        📧 <strong>${item.correo_cliente || 'N/A'}</strong> &nbsp;|&nbsp; 📱 ${item.telefono_cliente || 'N/A'}
                    </p>
                    <p class="question-description" style="font-size: 13px;">📅 ${fecha}</p>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <select class="text-input" style="width: auto; min-width: 140px; padding: 0 10px; min-height: 36px; font-size: 13px;" onchange="updateStatus('${item.id}', this.value)">
                        <option value="Pendiente" ${item.estado === 'Pendiente' || !item.estado ? 'selected' : ''}>⏳ Pendiente</option>
                        <option value="Completada" ${item.estado === 'Completada' ? 'selected' : ''}>✅ Completada</option>
                        <option value="Archivada" ${item.estado === 'Archivada' ? 'selected' : ''}>🗄️ Archivada</option>
                        <option value="Cancelada" ${item.estado === 'Cancelada' ? 'selected' : ''}>❌ Cancelada</option>
                    </select>
                    ${item.archivo_adjunto_url 
                        ? `<a href="${item.archivo_adjunto_url}" target="_blank" class="button ghost" style="font-size: 13px; min-height: 36px; padding: 0 14px;">📎 Ver Archivo Adjunto</a>` 
                        : ''}
                    <button class="button" style="font-size: 13px; min-height: 36px; padding: 0 14px;" onclick="toggleDetails('${item.id}')">Ver Respuestas</button>
                    <button class="button ghost" style="font-size: 13px; min-height: 36px; padding: 0 14px; color: var(--danger); border-color: var(--danger);" onclick="deleteRequest('${item.id}')">🗑️ Borrar</button>
                </div>
            </div>

            <!-- Detalles Ocultos (Respuestas) -->
            <div id="details-${item.id}" style="display:none; margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--line);">
                <h4 style="margin-bottom: 16px; color: var(--ink);">Respuestas del Formulario:</h4>
                <div style="display: grid; gap: 16px;">
                    ${(item.respuestas || []).map(r => `
                        <div style="background: var(--bg-color); padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--line);">
                            <strong style="display:block; font-size: 14px; margin-bottom: 8px; color: var(--brand);">${r.grupo} | ${r.pregunta}</strong>
                            <p style="font-size: 14px; white-space: pre-wrap; color: var(--ink); margin: 0;">${r.respuesta}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </article>
        `;
    }).join('');
}

// Función global para el botón "Ver Respuestas"
window.toggleDetails = (id) => {
    const el = document.getElementById(`details-${id}`);
    if (el.style.display === 'none') {
        el.style.display = 'block';
    } else {
        el.style.display = 'none';
    }
};

window.updateStatus = async (id, newStatus) => {
    const { error } = await supabaseClient
        .from('capturas_planes')
        .update({ estado: newStatus })
        .eq('id', id);

    if (error) {
        alert('Error al actualizar el estado: ' + error.message);
        return;
    }
    
    // Actualizamos localmente y volvemos a renderizar
    const item = allData.find(i => i.id === id);
    if (item) item.estado = newStatus;
    
    // Disparar la búsqueda nuevamente para reflejar el estado actual del filtro si lo hubiera
    document.getElementById('searchDash').dispatchEvent(new Event('input'));
};

window.deleteRequest = async (id) => {
    if (!confirm('¿Estás seguro de que deseas borrar esta solicitud de forma permanente?')) return;

    const { error } = await supabaseClient
        .from('capturas_planes')
        .delete()
        .eq('id', id);

    if (error) {
        alert('Error al borrar la solicitud: ' + error.message);
        return;
    }

    // Actualizamos localmente eliminando el item
    allData = allData.filter(i => i.id !== id);
    
    // Disparar la búsqueda nuevamente
    document.getElementById('searchDash').dispatchEvent(new Event('input'));
};

// Buscador
document.getElementById('searchDash').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = allData.filter(item => 
        (item.nombre_cliente || '').toLowerCase().includes(q) ||
        (item.correo_cliente || '').toLowerCase().includes(q) ||
        (item.plan_nombre || '').toLowerCase().includes(q)
    );
    renderData(filtered);
});

// Lógica de Generación de Enlaces de Planes
const planSelect = document.getElementById("planSelect");
const copyLinkBtn = document.getElementById("copyLinkBtn");
const copyFeedback = document.getElementById("copyFeedback");

if (typeof SUBLIMAWEB_PLANS !== "undefined" && planSelect) {
    // Llenar el select con los planes
    SUBLIMAWEB_PLANS.forEach(plan => {
        const option = document.createElement("option");
        option.value = plan.id;
        option.textContent = `Nivel ${plan.nivel} - ${plan.titulo}`;
        planSelect.appendChild(option);
    });

    copyLinkBtn.addEventListener("click", () => {
        const planId = planSelect.value;
        if (!planId) return;

        // Construir URL asumiendo que index.html y dashboard.html están en el mismo directorio
        const currentPath = window.location.pathname;
        let basePath = currentPath.substring(0, currentPath.lastIndexOf('/')) || '';
        const origin = window.location.origin;
        
        // Formar el enlace
        const link = `${origin}${basePath}/index.html?plan=${planId}`;
        
        // Copiar al portapapeles
        navigator.clipboard.writeText(link).then(() => {
            copyFeedback.style.display = "block";
            setTimeout(() => {
                copyFeedback.style.display = "none";
            }, 3000);
        }).catch(err => {
            console.error('Error al copiar: ', err);
            // Fallback
            prompt("Copia el siguiente enlace:", link);
        });
    });
}

// Inicializar (el loadData ahora se llama al pasar el login, pero para testeo rápido si alguien quita el login, queda acá comentado)
// loadData();
