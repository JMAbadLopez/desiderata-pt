// DATASET DE RESPALDO (En caso de que falle fetch por restricciones CORS en local file://)
const EMBEDDED_SCHEDULE = [
  {
    "id": 1,
    "group": "1º FPB",
    "hours": 11,
    "module": "M Equip. Eléctricos y Electrónicos"
  },
  {
    "id": 2,
    "group": "1º FPB",
    "hours": 7,
    "module": "M Montaje y Mto. Sist. Inform"
  },
  {
    "id": 3,
    "group": "CIBERSEGURIDAD",
    "hours": 4,
    "module": "T Análisis forense informático"
  },
  {
    "id": 4,
    "group": "CIBERSEGURIDAD",
    "hours": 4,
    "module": "T Puesta en producción segura"
  },
  {
    "id": 5,
    "group": "CIBERSEGURIDAD",
    "hours": 7,
    "module": "T Bastionado de redes y sistemas"
  },
  {
    "id": 6,
    "group": "2º FPB",
    "hours": 8,
    "module": "M Int. Mto. Redes Transm. Datos"
  },
  {
    "id": 7,
    "group": "2º FPB",
    "hours": 8,
    "module": "M Op. Aux. Configu. Y Explotación"
  },
  {
    "id": 8,
    "group": "2º FPB",
    "hours": 2,
    "module": "M Proyecto intermodular"
  },
  {
    "id": 9,
    "group": "1º-SMR-M",
    "hours": 7,
    "module": "M Montaje y mto"
  },
  {
    "id": 10,
    "group": "1º-SMR-M",
    "hours": 7,
    "module": "M Aplics Ofimáticas"
  },
  {
    "id": 11,
    "group": "1º-SMR-M",
    "hours": 4,
    "module": "M SOP Monopuesto"
  },
  {
    "id": 12,
    "group": "1º-SMR-T1",
    "hours": 7,
    "module": "T Montaje y mto"
  },
  {
    "id": 13,
    "group": "1º-SMR-T1",
    "hours": 7,
    "module": "T Aplics Ofimáticas (VAL)"
  },
  {
    "id": 14,
    "group": "1º-SMR-T1",
    "hours": 4,
    "module": "T SOP Monopuesto"
  },
  {
    "id": 15,
    "group": "1º-SMR-SM",
    "hours": 6,
    "module": "SM Montaje y mto"
  },
  {
    "id": 16,
    "group": "1º-SMR-SM",
    "hours": 6,
    "module": "SM Aplics Ofimáticas"
  },
  {
    "id": 17,
    "group": "1º-SMR-SM",
    "hours": 3,
    "module": "SM SOP Monopuesto"
  },
  {
    "id": 18,
    "group": "1º-SMR-T2",
    "hours": 7,
    "module": "T Montaje y mto"
  },
  {
    "id": 19,
    "group": "1º-SMR-T2",
    "hours": 7,
    "module": "T Aplics Ofimáticas"
  },
  {
    "id": 20,
    "group": "1º-SMR-T2",
    "hours": 4,
    "module": "T SOP Monopuesto"
  },
  {
    "id": 21,
    "group": "2º-SMR-M",
    "hours": 6,
    "module": "M Sistemas Operativos en Red"
  },
  {
    "id": 22,
    "group": "2º-SMR-T1",
    "hours": 6,
    "module": "T Sistemas Operativos en Red"
  },
  {
    "id": 23,
    "group": "2º-SMR-T1",
    "hours": 1,
    "module": "T Digitalización"
  },
  {
    "id": 24,
    "group": "2º-SMR-T1",
    "hours": 2,
    "module": "T Proyecto intermodular"
  },
  {
    "id": 25,
    "group": "2º-SMR-SM",
    "hours": 6,
    "module": "SM Sistemas Operativos en Red"
  },
  {
    "id": 26,
    "group": "2º-SMR-T2",
    "hours": 6,
    "module": "T Sistemas Operativos en Red"
  },
  {
    "id": 27,
    "group": "2º-SMR-T2",
    "hours": 1,
    "module": "T Digitalización"
  },
  {
    "id": 28,
    "group": "2º-SMR-T2",
    "hours": 2,
    "module": "T Proyecto intermodular"
  },
  {
    "id": 29,
    "group": "1º-ASIR-M",
    "hours": 7,
    "module": "M Implantación de SOP"
  },
  {
    "id": 30,
    "group": "1º-ASIR-M",
    "hours": 3,
    "module": "M Fundamentos de Hardware"
  },
  {
    "id": 31,
    "group": "1º-ASIR-SM",
    "hours": 6,
    "module": "SM Implantación de SOP"
  },
  {
    "id": 32,
    "group": "1º-ASIR-SM",
    "hours": 2,
    "module": "SM Fundamentos de Hardware"
  },
  {
    "id": 33,
    "group": "2º-ASIR-M",
    "hours": 4,
    "module": "M Adm de Sist. Operativos"
  },
  {
    "id": 34,
    "group": "2º-ASIR-M",
    "hours": 1,
    "module": "M Digitalización"
  },
  {
    "id": 35,
    "group": "2º-ASIR-M",
    "hours": 3,
    "module": "M Módulo optativo"
  },
  {
    "id": 36,
    "group": "2º-ASIR-SM",
    "hours": 4,
    "module": "SM Adm de Sist. Operativos"
  },
  {
    "id": 37,
    "group": "2º-ASIR-SM",
    "hours": 1,
    "module": "SM Digitalización"
  },
  {
    "id": 38,
    "group": "1º-DAW-M",
    "hours": 5,
    "module": "M Sistemas informáticos"
  },
  {
    "id": 39,
    "group": "1º-DAM-T",
    "hours": 5,
    "module": "T Sistemas informáticos"
  },
  {
    "id": 40,
    "group": "1º-DAW-SM",
    "hours": 4,
    "module": "SM Sistemas informáticos"
  },
  {
    "id": 41,
    "group": "1º-DAM-SM",
    "hours": 4,
    "module": "SM Sistemas informáticos"
  },
  {
    "id": 42,
    "group": "2º-DAW-M",
    "hours": 6,
    "module": "M Desarrollo Web ent. Cliente"
  },
  {
    "id": 43,
    "group": "2º-DAW-M",
    "hours": 4,
    "module": "M Diseño Interfaces Web"
  },
  {
    "id": 44,
    "group": "2º-DAW-M",
    "hours": 3,
    "module": "M Módulo optativo"
  },
  {
    "id": 45,
    "group": "2º-DAW-SM",
    "hours": 6,
    "module": "SM Desarrollo Web ent. Cliente"
  },
  {
    "id": 46,
    "group": "2º-DAW-SM",
    "hours": 4,
    "module": "SM Diseño Interfaces Web"
  },
  {
    "id": 47,
    "group": "2º-DAM-T",
    "hours": 5,
    "module": "T Desarrollo de Interfaces"
  },
  {
    "id": 48,
    "group": "2º-DAM-T",
    "hours": 4,
    "module": "T Sists de Gestión Empresarial"
  },
  {
    "id": 49,
    "group": "2º-DAM-T",
    "hours": 1,
    "module": "T Digitalización"
  },
  {
    "id": 50,
    "group": "2º-DAM-SM",
    "hours": 5,
    "module": "SM Desarrollo de Interfaces"
  },
  {
    "id": 51,
    "group": "2º-DAM-SM",
    "hours": 3,
    "module": "SM Sists de Gestión Empresarial"
  },
  {
    "id": 52,
    "group": "2º-DAM-SM",
    "hours": 2,
    "module": "SM Proyecto intermodular"
  },
  {
    "id": 53,
    "group": "2º-DAM-SM",
    "hours": 1,
    "module": "SM Digitalización"
  }
];

// VARIABLES DE ESTADO GLOBAL
let modulesData = [];
let selectedModuleIds = new Set();
let unavailableModuleIds = new Set();
let teacherName = "";
let targetHours = 18;

// FILTROS
let currentFilters = {
    search: "",
    course: "all",
    shift: "all",
    hideUnavailable: false
};

// CONSTANTES DEL CIRCULAR PROGRESS
const CIRCUMFERENCE = 439.82; // 2 * Math.PI * 70

// ELEMENTOS DEL DOM
const DOM = {
    themeToggle: document.getElementById("theme-toggle"),
    teacherNameInput: document.getElementById("teacher-name"),
    targetHoursInput: document.getElementById("target-hours"),
    searchInput: document.getElementById("search-input"),
    courseFilters: document.getElementById("course-filters"),
    shiftFilters: document.getElementById("shift-filters"),
    modulesContainer: document.getElementById("modules-container"),
    catalogCount: document.getElementById("catalog-count"),
    hideUnavailableCheckbox: document.getElementById("hide-unavailable-checkbox"),
    teachersDatalist: document.getElementById("teachers-list"),
    
    // Sidebar
    totalHoursDisplay: document.getElementById("total-hours-display"),
    progressCircle: document.getElementById("progress-circle"),
    statusBadge: document.getElementById("status-badge"),
    summaryTeacherName: document.getElementById("summary-teacher-name"),
    summaryModuleCount: document.getElementById("summary-module-count"),
    summaryTargetHours: document.getElementById("summary-target-hours"),
    selectedItemsContainer: document.getElementById("selected-items-container"),
    
    // Acciones
    btnPrint: document.getElementById("btn-print"),
    btnCopy: document.getElementById("btn-copy"),
    btnClear: document.getElementById("btn-clear"),
    
    // Plantilla de Impresión
    printTeacherName: document.getElementById("print-teacher-name"),
    printDate: document.getElementById("print-date"),
    printTableBody: document.getElementById("print-table-body"),
    printTotalHours: document.getElementById("print-total-hours"),
    printTargetHours: document.getElementById("print-target-hours")
};

// 1. INICIALIZACIÓN
document.addEventListener("DOMContentLoaded", init);

async function init() {
    setupEventListeners();
    setupTheme();
    loadFromLocalStorage();
    await loadScheduleData();
    render();
}

// 2. CONFIGURACIÓN DE ELEMENTOS Y EVENTOS
function setupEventListeners() {
    // Inputs
    DOM.teacherNameInput.addEventListener("input", (e) => {
        teacherName = e.target.value.trim();
        DOM.summaryTeacherName.textContent = teacherName || "No especificado";
    });
    
    DOM.teacherNameInput.addEventListener("change", (e) => {
        const newName = e.target.value.trim();
        loadFromLocalStorage(newName);
        render();
    });
    
    DOM.targetHoursInput.addEventListener("input", (e) => {
        let val = parseInt(e.target.value);
        if (isNaN(val) || val < 1) val = 1;
        targetHours = val;
        DOM.summaryTargetHours.textContent = `${targetHours} horas`;
        renderSummary();
        saveToLocalStorage();
    });
    
    DOM.searchInput.addEventListener("input", (e) => {
        currentFilters.search = e.target.value.toLowerCase().trim();
        renderModules();
    });
    
    // Filtros de Cursos
    DOM.courseFilters.addEventListener("click", (e) => {
        const btn = e.target.closest(".badge");
        if (!btn) return;
        
        DOM.courseFilters.querySelectorAll(".badge").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        currentFilters.course = btn.dataset.course;
        renderModules();
    });
    
    // Filtros de Turno
    DOM.shiftFilters.addEventListener("click", (e) => {
        const btn = e.target.closest(".badge");
        if (!btn) return;
        
        DOM.shiftFilters.querySelectorAll(".badge").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        currentFilters.shift = btn.dataset.shift;
        renderModules();
    });
    
    // Acciones del Sidebar
    DOM.themeToggle.addEventListener("click", toggleTheme);
    DOM.btnClear.addEventListener("click", clearSelection);
    DOM.btnCopy.addEventListener("click", copySelectionJSON);
    DOM.btnPrint.addEventListener("click", exportPDF);
    
    // Filtro de Disponibilidad
    DOM.hideUnavailableCheckbox.addEventListener("change", (e) => {
        currentFilters.hideUnavailable = e.target.checked;
        renderModules();
    });
}

// 3. TEMA OSCURO / CLARO
function setupTheme() {
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
}

// 4. CARGA DE DATOS
async function loadScheduleData() {
    try {
        const response = await fetch("schedule.json");
        if (!response.ok) throw new Error("Fallo al cargar el archivo JSON");
        modulesData = await response.json();
        console.log("Cargado correctamente desde schedule.json");
    } catch (err) {
        console.warn("Error cargando schedule.json. Usando datos incrustados de respaldo:", err.message);
        modulesData = EMBEDDED_SCHEDULE;
    }
}

// 5. PERSISTENCIA DE DATOS (LOCAL STORAGE)
const getStorageKeySuffix = (name) => name.toLowerCase().trim().replace(/[^a-z0-9]/g, '_');

function getSavedTeachersList() {
    try {
        const raw = localStorage.getItem("planificador_docente_teachers_list");
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function updateTeachersDatalist(teachers) {
    if (!DOM.teachersDatalist) return;
    DOM.teachersDatalist.innerHTML = "";
    teachers.forEach(t => {
        const option = document.createElement("option");
        option.value = t;
        DOM.teachersDatalist.appendChild(option);
    });
}

function saveToLocalStorage() {
    if (!teacherName) {
        const state = {
            selectedIds: Array.from(selectedModuleIds),
            unavailableIds: Array.from(unavailableModuleIds),
            teacherName: "",
            targetHours: targetHours
        };
        localStorage.setItem("planificador_docente_state_default", JSON.stringify(state));
        return;
    }
    
    const suffix = getStorageKeySuffix(teacherName);
    const state = {
        selectedIds: Array.from(selectedModuleIds),
        unavailableIds: Array.from(unavailableModuleIds),
        teacherName: teacherName,
        targetHours: targetHours
    };
    
    localStorage.setItem(`planificador_docente_state_${suffix}`, JSON.stringify(state));
    localStorage.setItem("planificador_docente_last_teacher", teacherName);
    
    let teachers = getSavedTeachersList();
    if (!teachers.includes(teacherName)) {
        teachers.push(teacherName);
        localStorage.setItem("planificador_docente_teachers_list", JSON.stringify(teachers));
        updateTeachersDatalist(teachers);
    }
}

function loadFromLocalStorage(nameToLoad = null) {
    let name = nameToLoad;
    if (name === null) {
        name = localStorage.getItem("planificador_docente_last_teacher") || "";
    }
    
    teacherName = name;
    DOM.teacherNameInput.value = teacherName;
    DOM.summaryTeacherName.textContent = teacherName || "No especificado";
    
    let key = "planificador_docente_state_default";
    if (teacherName) {
        const suffix = getStorageKeySuffix(teacherName);
        key = `planificador_docente_state_${suffix}`;
    }
    
    const raw = localStorage.getItem(key);
    if (raw) {
        try {
            const state = JSON.parse(raw);
            selectedModuleIds = new Set(state.selectedIds || []);
            unavailableModuleIds = new Set(state.unavailableIds || []);
            targetHours = state.targetHours || 18;
            DOM.targetHoursInput.value = targetHours;
            DOM.summaryTargetHours.textContent = `${targetHours} horas`;
        } catch (e) {
            console.error("Error al leer el estado de localStorage", e);
        }
    } else {
        selectedModuleIds.clear();
        unavailableModuleIds.clear();
        targetHours = 18;
        DOM.targetHoursInput.value = targetHours;
        DOM.summaryTargetHours.textContent = `${targetHours} horas`;
    }
    
    const teachers = getSavedTeachersList();
    updateTeachersDatalist(teachers);
}

// 6. RENDERIZADO DE MÓDULOS (CATÁLOGO)
function renderModules() {
    // 1. Filtrar los módulos
    const filtered = modulesData.filter(m => {
        // Filtro de Disponibilidad
        if (currentFilters.hideUnavailable && unavailableModuleIds.has(m.id)) {
            return false;
        }

        // Filtro de Texto
        const matchesSearch = !currentFilters.search || 
            m.module.toLowerCase().includes(currentFilters.search) || 
            m.group.toLowerCase().includes(currentFilters.search);
        
        if (!matchesSearch) return false;
        
        // Filtro de Curso/Ciclo
        if (currentFilters.course !== "all") {
            const course = currentFilters.course;
            if (course === "Secundaria") {
                // Filtramos ESO, BACH/BAT, PAC
                const isSec = m.group.includes("ESO") || m.group.includes("BACH") || m.group.includes("PAC") || m.module.includes("ESO") || m.module.includes("BAT") || m.module.includes("PAC");
                if (!isSec) return false;
            } else {
                // SMR, ASIR, DAW, DAM, CIBER
                const regex = new RegExp(`\\b${course}\\b`, "i");
                const matchesGroup = regex.test(m.group);
                const matchesMod = regex.test(m.module);
                if (!matchesGroup && !matchesMod) return false;
            }
        }
        
        // Filtro de Turno
        if (currentFilters.shift !== "all") {
            const shift = currentFilters.shift;
            
            // Analizar el código de turno. Los grupos suelen terminar en:
            // -M (Mañana)
            // -T, -T1, -T2 (Tarde)
            // -SM (Semipresencial)
            // CIBERSEGURIDAD es Tarde (T)
            // ESO, BACH son Mañana (M/MAÑANAS)
            let itemShift = "";
            const g = m.group.toUpperCase();
            
            if (g.endsWith("-M") || g.includes(" MAÑANAS") || g.includes("ESO") || g.includes("BACH")) {
                itemShift = "M";
            } else if (g.endsWith("-SM") || g.includes(" SM")) {
                itemShift = "SM";
            } else if (g.endsWith("-T") || g.endsWith("-T1") || g.endsWith("-T2") || g === "CIBERSEGURIDAD" || g === "PAC" || m.module.startsWith("T ")) {
                itemShift = "T";
            } else {
                // Tratar de deducir del nombre del módulo
                const mod = m.module.trim();
                if (mod.startsWith("M ")) itemShift = "M";
                else if (mod.startsWith("T ")) itemShift = "T";
                else if (mod.startsWith("SM ")) itemShift = "SM";
            }
            
            if (itemShift !== shift) return false;
        }
        
        return true;
    });
    
    // 2. Renderizar a HTML
    DOM.catalogCount.textContent = `${filtered.length} módulo${filtered.length !== 1 ? 's' : ''}`;
    
    if (filtered.length === 0) {
        DOM.modulesContainer.innerHTML = `
            <div class="empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <p>No se encontraron asignaturas que coincidan con los filtros seleccionados.</p>
            </div>
        `;
        return;
    }
    
    DOM.modulesContainer.innerHTML = "";
    
    filtered.forEach(m => {
        const isSelected = selectedModuleIds.has(m.id);
        const isUnavailable = unavailableModuleIds.has(m.id);
        
        // Deducir etiqueta de curso
        let tagClass = "tag-secundaria";
        let tagLabel = "Otros";
        if (m.group.includes("SMR")) { tagClass = "tag-smr"; tagLabel = "SMR"; }
        else if (m.group.includes("ASIR")) { tagClass = "tag-asir"; tagLabel = "ASIR"; }
        else if (m.group.includes("DAW")) { tagClass = "tag-daw"; tagLabel = "DAW"; }
        else if (m.group.includes("DAM")) { tagClass = "tag-dam"; tagLabel = "DAM"; }
        else if (m.group.includes("CIBER")) { tagClass = "tag-ciber"; tagLabel = "Ciber"; }
        else if (m.group.includes("FPB")) { tagClass = "tag-fpb"; tagLabel = "FPB"; }
        
        const card = document.createElement("div");
        card.className = `module-card ${isSelected ? 'selected' : ''} ${isUnavailable ? 'card-unavailable' : ''}`;
        card.dataset.id = m.id;
        
        card.innerHTML = `
            <button class="btn-availability-toggle" title="${isUnavailable ? 'Marcar como disponible' : 'Marcar como no disponible'}">
                <svg class="lock-open-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>
                <svg class="lock-closed-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            </button>
            <div class="card-select-indicator">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <div class="card-info">
                <div class="card-group">${m.group}</div>
                <div class="card-title" title="${m.module}">${m.module}</div>
            </div>
            <div class="card-footer">
                <div class="tag-container">
                    <span class="meta-tag ${tagClass}">${tagLabel}</span>
                    <span class="unavailable-badge">No disponible</span>
                </div>
                <span class="hours-badge">${m.hours} H/S</span>
            </div>
        `;
        
        card.addEventListener("click", (e) => {
            // Si hace clic en el candado de disponibilidad
            if (e.target.closest(".btn-availability-toggle")) {
                e.stopPropagation();
                toggleModuleAvailability(m.id);
                return;
            }
            
            // Si el módulo no está bloqueado, alternar selección
            if (!unavailableModuleIds.has(m.id)) {
                toggleModuleSelection(m.id);
            }
        });
        
        DOM.modulesContainer.appendChild(card);
    });
}

// 7. GESTIÓN DE SELECCIÓN Y ACTUALIZACIÓN DE RESUMEN
function toggleModuleSelection(id) {
    if (selectedModuleIds.has(id)) {
        selectedModuleIds.delete(id);
    } else {
        selectedModuleIds.add(id);
    }
    
    // Guardar estado y actualizar vistas
    saveToLocalStorage();
    
    // Actualizar clase del card en la interfaz directamente para un feedback visual instantáneo
    const card = DOM.modulesContainer.querySelector(`.module-card[data-id="${id}"]`);
    if (card) {
        card.classList.toggle("selected");
    }
    
    renderSummary();
}

function toggleModuleAvailability(id) {
    if (unavailableModuleIds.has(id)) {
        unavailableModuleIds.delete(id);
    } else {
        unavailableModuleIds.add(id);
        // Si el módulo estaba seleccionado, quitarlo
        if (selectedModuleIds.has(id)) {
            selectedModuleIds.delete(id);
            const card = DOM.modulesContainer.querySelector(`.module-card[data-id="${id}"]`);
            if (card) {
                card.classList.remove("selected");
            }
        }
    }
    
    saveToLocalStorage();
    render();
}

function renderSummary() {
    let totalHours = 0;
    const selectedModules = [];
    
    // Obtener los módulos seleccionados
    modulesData.forEach(m => {
        if (selectedModuleIds.has(m.id)) {
            totalHours += m.hours;
            selectedModules.push(m);
        }
    });
    
    // Ordenar los seleccionados por grupo para mostrarlos ordenados en el sidebar
    selectedModules.sort((a, b) => a.group.localeCompare(b.group));
    
    // 1. Mostrar Horas Totales
    animateCount(DOM.totalHoursDisplay, totalHours);
    DOM.summaryModuleCount.textContent = selectedModules.length;
    
    // 2. Actualizar Progress Ring
    updateProgressRing(totalHours);
    
    // 3. Actualizar Badge de Estado
    updateStatusBadge(totalHours);
    
    // 4. Renderizar lista de seleccionados
    renderSelectedList(selectedModules);
}

// Animación de contador de horas
function animateCount(element, targetVal) {
    const startVal = parseInt(element.textContent) || 0;
    if (startVal === targetVal) return;
    
    const duration = 250; // ms
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing out quadratic
        const easeProgress = progress * (2 - progress);
        
        const currentVal = Math.round(startVal + easeProgress * (targetVal - startVal));
        element.textContent = currentVal;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = targetVal;
        }
    }
    requestAnimationFrame(update);
}

function updateProgressRing(totalHours) {
    const percent = Math.min((totalHours / targetHours) * 100, 100);
    const offset = CIRCUMFERENCE - (percent / 100) * CIRCUMFERENCE;
    DOM.progressCircle.style.strokeDashoffset = offset;
    
    // Cambiar dinámicamente los colores CSS variables del gradiente de la barra
    if (totalHours === 0) {
        document.documentElement.style.setProperty('--primary-glow', 'var(--border-color)');
        document.documentElement.style.setProperty('--accent-glow', 'var(--border-color)');
    } else if (totalHours < targetHours) {
        // Menos horas: Degradado Naranja -> Índigo
        document.documentElement.style.setProperty('--primary-glow', '#f59e0b');
        document.documentElement.style.setProperty('--accent-glow', '#6366f1');
    } else if (totalHours === targetHours) {
        // Horas exactas: Esmeralda puro
        document.documentElement.style.setProperty('--primary-glow', '#10b981');
        document.documentElement.style.setProperty('--accent-glow', '#10b981');
    } else {
        // Exceso de horas: Rojo advertencia
        document.documentElement.style.setProperty('--primary-glow', '#f59e0b');
        document.documentElement.style.setProperty('--accent-glow', '#ef4444');
    }
}

function updateStatusBadge(totalHours) {
    // Limpiar clases
    DOM.statusBadge.className = "status-badge";
    
    if (totalHours === 0) {
        DOM.statusBadge.textContent = "Sin selección";
        DOM.statusBadge.classList.add("status-empty");
    } else if (totalHours < targetHours) {
        DOM.statusBadge.textContent = `Faltan ${targetHours - totalHours} horas`;
        DOM.statusBadge.classList.add("status-under");
    } else if (totalHours === targetHours) {
        DOM.statusBadge.textContent = "¡Completado exacto!";
        DOM.statusBadge.classList.add("status-ok");
    } else {
        DOM.statusBadge.textContent = `Exceso de ${totalHours - targetHours} horas`;
        DOM.statusBadge.classList.add("status-over");
    }
}

function renderSelectedList(selectedModules) {
    if (selectedModules.length === 0) {
        DOM.selectedItemsContainer.innerHTML = `
            <div class="empty-list-message">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                <p>No has seleccionado ningún módulo todavía. Haz clic en las tarjetas de la izquierda para añadirlos.</p>
            </div>
        `;
        return;
    }
    
    DOM.selectedItemsContainer.innerHTML = "";
    
    selectedModules.forEach(m => {
        const row = document.createElement("div");
        row.className = "selected-item-row";
        row.innerHTML = `
            <div class="selected-item-info">
                <span class="selected-item-group">${m.group}</span>
                <span class="selected-item-name" title="${m.module}">${m.module}</span>
            </div>
            <span class="selected-item-hours">${m.hours}h</span>
            <button class="btn-remove" title="Quitar módulo">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
        `;
        
        // Quitar módulo al pulsar cruz
        row.querySelector(".btn-remove").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleModuleSelection(m.id);
            // Si la tarjeta está cargada en el catálogo actual, deseleccionarla
            const card = DOM.modulesContainer.querySelector(`.module-card[data-id="${m.id}"]`);
            if (card) card.classList.remove("selected");
        });
        
        DOM.selectedItemsContainer.appendChild(row);
    });
}

// 8. ACCIONES (COPIAR, IMPRIMIR, LIMPIAR)
function clearSelection() {
    if (selectedModuleIds.size === 0) return;
    
    if (confirm("¿Estás seguro de que deseas limpiar toda tu selección de módulos?")) {
        selectedModuleIds.clear();
        saveToLocalStorage();
        
        // Quitar la clase selected de todas las tarjetas
        DOM.modulesContainer.querySelectorAll(".module-card").forEach(c => {
            c.classList.remove("selected");
        });
        
        renderSummary();
    }
}

function copySelectionJSON() {
    if (selectedModuleIds.size === 0) {
        alert("No hay ningún módulo seleccionado para copiar.");
        return;
    }
    
    const selected = modulesData.filter(m => selectedModuleIds.has(m.id));
    const exportObj = {
        profesor: teacherName || "No especificado",
        horas_totales: selected.reduce((sum, m) => sum + m.hours, 0),
        horas_objetivo: targetHours,
        modulos: selected.map(m => ({
            grupo: m.group,
            modulo: m.module,
            horas: m.hours
        }))
    };
    
    const jsonStr = JSON.stringify(exportObj, null, 2);
    
    navigator.clipboard.writeText(jsonStr)
        .then(() => {
            alert("✓ Copiado al portapapeles en formato JSON. ¡Listo para enviar!");
        })
        .catch(err => {
            console.error("Fallo al copiar", err);
            // Fallback con un textarea
            const ta = document.createElement("textarea");
            ta.value = jsonStr;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            alert("✓ Copiado al portapapeles (método alternativo).");
        });
}

function exportPDF() {
    const selected = modulesData.filter(m => selectedModuleIds.has(m.id));
    
    // Rellenar datos en la plantilla de impresión
    DOM.printTeacherName.textContent = teacherName || "No especificado";
    
    const now = new Date();
    DOM.printDate.textContent = now.toLocaleDateString("es-ES") + " a las " + now.toLocaleTimeString("es-ES", {hour: '2-digit', minute:'2-digit'});
    
    DOM.printTableBody.innerHTML = "";
    
    let total = 0;
    if (selected.length === 0) {
        DOM.printTableBody.innerHTML = `
            <tr>
                <td colspan="3" style="text-align: center; font-style: italic;">No hay módulos seleccionados.</td>
            </tr>
        `;
    } else {
        selected.sort((a, b) => a.group.localeCompare(b.group));
        selected.forEach(m => {
            total += m.hours;
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><strong>${m.group}</strong></td>
                <td>${m.hours} H/S</td>
                <td>${m.module}</td>
            `;
            DOM.printTableBody.appendChild(tr);
        });
    }
    
    DOM.printTotalHours.textContent = `${total} H/S`;
    DOM.printTargetHours.textContent = `${targetHours} H/S`;
    
    // Disparar diálogo de impresión
    window.print();
}

// 9. RENDER GENERAL
function render() {
    renderModules();
    renderSummary();
}
