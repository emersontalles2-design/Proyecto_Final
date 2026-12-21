/*  Cards - Projects */

const projects = [
  {
    categories: "automation sap",
    image: "media/projects/client-base-flow.png",
    imageAlt: "Automatización de la Base de Clientes",
    label: "#01 · LOGÍSTICA & ERP",
    technologies: "VBA · API Geocode · SAP · RoadNet",
    icon: "ri-route-line",
    title: "Automatización de la Base de Clientes",
    description:
      "Obtención de coordenadas geográficas vía API, layout estructurado e importación directa al sistema de ruteo RoadNet integrado al ERP SAP.",
    impact:
      "100% automatizado · Reducción significativa de tiempo operativo y rutas optimizadas.",
    tool: "Excel Online / VBA",
  },
  {
    categories: "automation bi",
    image: "media/projects/kiln-daily-report.png",
    imageAlt: "Dashboard de Producción de Hornos",
    label: "#02 · INDUSTRIA PESADA",
    technologies: "Power BI · AVEVA PI · Figma",
    icon: "ri-building-2-line",
    title: "Dashboard de Producción de Hornos",
    description:
      "Daily report industrial con seguimiento de KPIs de productividad, confiabilidad, horas trabajadas y tasa de sustitución por combustibles alternativos.",
    impact:
      "Monitorización continua en tiempo real · Indicadores críticos de MTBF.",
    tool: "Power Automate",
  },
  {
    categories: "automation python",
    image: "media/projects/invoice-desktop.png",
    imageAlt: "Extractor de Datos de Facturas en PDF",
    label: "#03 · PYTHON APPS",
    technologies: "Python · CustomTkinter · Flask · Pandas",
    icon: "ri-code-line",
    title: "Extractor de Datos de Facturas en PDF",
    description:
      "Extracción y estructuración automática de datos de facturas de energía en PDF, con dashboard analítico, gestión de parámetros, budget y remuneración mFRR (.exe local y web).",
    impact:
      "Procesamiento automatizado de facturas por lotes · Eliminación de errores manuales.",
    tool: "Pdfplumber",
  },
  {
    categories: "automation bi",
    image: "media/projects/peoc-flow.png",
    imageAlt: "Evaluación para Certificación Operacional PEOC",
    label: "#04 · OPERACIONES & RRHH",
    technologies: "Forms · Power Automate · Power BI",
    icon: "ri-verified-badge-fill",
    title: "Evaluación para Certificación Operacional (PEOC)",
    description:
      "Recolección automatizada de respuestas, aplicación de criterios de evaluación con cálculo de puntuación y envío inmediato del informe individual a cada operador de planta.",
    impact:
      "Flujo 100% sin fricción · Feedback instantáneo para la operación de fábrica.",
    tool: "Outlook Auto",
  },
  {
    categories: "bi",
    image: "media/projects/whr-report.png",
    imageAlt: "Reporte de Waste Heat Recovery WHR",
    label: "#05 · EFICIENCIA ENERGÉTICA",
    technologies: "AVEVA PI System · Power BI · DAX",
    icon: "ri-leaf-line",
    title: "Reporte de Waste Heat Recovery (WHR)",
    description:
      "Informe digital y analítico de energía recuperada del proceso industrial, con visión de evolución mensual y acumulado anual consolidado.",
    impact:
      "Telemetría industrial precisa · Trazabilidad de eficiencia energética.",
    tool: "Power Query",
  },
  {
    categories: "automation",
    image: "media/projects/email-report.png",
    imageAlt: "Automatización de Reportes por Correo",
    label: "#06 · RPA & PIPELINES",
    technologies: "Power Automate · Outlook · PDF Services",
    icon: "ri-mail-check-line",
    title: "Automatización de Reportes por Correo",
    description:
      "Distribución automatizada de informes diarios de KPIs operacionales directamente a gerentes y equipos de turno con PDF generado y adjuntado dinámicamente.",
    impact:
      "Cero retrasos en envíos · Información disponible antes del inicio de turno.",
    tool: "Automated Flow",
  },
  {
    categories: "bi sap",
    image: "media/projects/fixed-assets-dashboard.png",
    imageAlt: "Dashboards de Activos Fijos Fixed Assets",
    label: "#07 · AUDITORÍA & SAP",
    technologies: "Power BI · ERP SAP · Excel Online · DAX",
    icon: "ri-bank-line",
    title: "Dashboards de Activos Fijos (Fixed Assets)",
    description:
      "Paneles gerenciales para control patrimonial de activos fijos y planificación estratégica de materiales en la cadena industrial integrada a SAP.",
    impact:
      "Visibilidad patrimonial total · Auditoría y conciliación en minutos.",
    tool: "Asset BI",
  },
];

const projectGrid = document.getElementById("projects-grid");

function generateProjects(projectList) {
  if (!projectGrid) {
    return;
  }

  projectGrid.replaceChildren();

  projectList.forEach((project) => {
    const projectCard = document.createElement("article");
    projectCard.classList.add("projects__card--layout");
    projectCard.innerHTML = `
      <div class="projects__card-content-row">
        <img
          alt="${project.imageAlt}"
          class="projects__card-content-image"
          decoding="async"
          loading="lazy"
          src="${project.image}"
        />
        <div class="projects__card-content-decoration"></div>
        <span class="projects__card-content-label">${project.label}</span>
      </div>
      <div class="projects__card-content-column">
        <div class="projects__card-content-column--description">
          <div class="projects__card-content-row--technology-stack">
            <span class="projects__card-content-label--technology-stack">${project.technologies}</span>
            <i
              aria-hidden="true"
              class="${project.icon} projects__card-content-image--technology-icon"
            ></i>
          </div>
          <h2 class="projects__card-content-heading">${project.title}</h2>
          <p class="projects__card-content-text">
            <span class="projects__card-content-label--solution">Solución:</span>
            ${project.description}
          </p>
        </div>
        <div class="projects__card-content-panel">
          <span class="projects__card-content-label--impact-heading">Métrica / Impacto</span>
          <p class="projects__card-content-text--impact">${project.impact}</p>
        </div>
        <div class="projects__card-content-row--tools">
          <span class="projects__card-content-label--tool">${project.tool}</span>
        </div>
      </div>
    `;

    projectGrid.appendChild(projectCard);
  });
}

generateProjects(projects);

/*  Filter */

const projectCount = document.getElementById("project-count");
const projectFilters = [
  { button: document.getElementById("filter-all"), category: "all" },
  {
    button: document.getElementById("filter-automation"),
    category: "automation",
  },
  { button: document.getElementById("filter-bi"), category: "bi" },
  { button: document.getElementById("filter-python"), category: "python" },
  { button: document.getElementById("filter-sap"), category: "sap" },
];

if (projectCount) {
  projectCount.textContent = String(projects.length);
}

projectFilters.forEach(({ button, category }) => {
  if (!button) {
    return;
  }

  button.addEventListener("click", () => {
    const filteredProjects =
      category === "all"
        ? projects
        : projects.filter((project) =>
            project.categories.split(/\s+/).includes(category),
          );

    generateProjects(filteredProjects);

    projectFilters.forEach(({ button: filterButton }) => {
      if (filterButton) {
        filterButton.setAttribute(
          "aria-pressed",
          String(filterButton === button),
        );
      }
    });

    if (projectCount) {
      projectCount.textContent = String(filteredProjects.length);
    }
  });
});
