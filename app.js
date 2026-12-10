const CLAVE_ADMIN = "1234";
const STORAGE_CONTENIDO = "audiostudio_contenido_v4";
const STORAGE_SETUPS = "audiostudio_db_setups_v4";
const STORAGE_COMPRAS = "audiostudio_db_compras_v1";
const USAR_BACKEND_MYSQL = false;
const URL_GUARDAR_COMPRA = "guardar_compra.php";

const contenidoOriginal = {
    titulo: "Audio desde Cero: Entiende, Ajusta y Domina tu Sonido",
    subtitulo: "Cambia entre módulos para aprender paso a paso, revisar escenarios reales o usar las herramientas interactivas sin perderte en una página interminable.",
    nivel1: "Si nunca has estudiado audio, imagina el sonido como ondas invisibles que viajan por el aire cuando algo vibra. Por eso una misma bocina suena clara en una sala con muebles y retumba en un cuarto vacío: las paredes rebotan o absorben esas ondas.",
    nivel2: "Para escuchar música o películas con buena calidad, la señal atraviesa varios componentes conectados en orden. Si uno falla o está mal calibrado, todo el sistema pierde claridad.",
    nivel3: "Al subir de nivel aparecen especificaciones clave: los Hertz (Hz) miden qué tan grave o agudo es un sonido, las vías indican cuántos altavoces dividen el trabajo dentro de una caja y los Watts RMS reflejan la potencia continua real.",
    consejo: "Separa tus bocinas al menos 20 a 30 cm de la pared trasera y evita encerrarlas en esquinas para mantener graves limpios y definidos.",
    videoUrl: "https://www.youtube.com/embed/lt8WROqPyS0?si=IKiKnT1ti9NY0mrl"
};

function normalizarYoutubeEmbed(url) {
    if (!url) return contenidoOriginal.videoUrl;
    if (url.includes("/embed/")) return url;

    const matchWatch = url.match(/[?&]v=([^&]+)/);
    if (matchWatch && matchWatch[1]) {
        return `https://www.youtube.com/embed/${matchWatch[1]}`;
    }

    const matchShort = url.match(/youtu\.be\/([^?&]+)/);
    if (matchShort && matchShort[1]) {
        return `https://www.youtube.com/embed/${matchShort[1]}`;
    }

    return url;
}

// --- NAVEGACIÓN POR MÓDULOS ---
const modulos = {
    aprender: document.getElementById("modulo-aprender"),
    escenarios: document.getElementById("modulo-escenarios"),
    herramientas: document.getElementById("modulo-herramientas"),
    tienda: document.getElementById("modulo-tienda")
};

document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("activo"));
        btn.classList.add("activo");

        const vista = btn.dataset.vista;

        if (vista === "todo") {
            Object.values(modulos).forEach((el) => {
                if (el) el.classList.remove("oculto");
            });
        } else {
            Object.entries(modulos).forEach(([nombre, el]) => {
                if (el) el.classList.toggle("oculto", nombre !== vista);
            });
        }
    });
});

// --- ESCENARIOS CON SENTIDO ---
const escenariosData = {
    estudio: {
        img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=900",
        alt: "Monitores de estudio profesionales",
        titulo: "Escucha Cercana en Escritorio (Campo Cercano)",
        desc: "<strong>Qué ves:</strong> Monitores orientados hacia el oyente. <strong>Clave práctica:</strong> Forma un triángulo equilátero entre ambas bocinas y tu cabeza, y evita que el borde del escritorio rebote el sonido directamente hacia arriba."
    },
    microfono: {
        img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=900",
        alt: "Micrófono y amplificación",
        titulo: "Captura de Voz y Señal de Entrada",
        desc: "<strong>Qué ves:</strong> Micrófono y equipo de procesamiento. <strong>Clave práctica:</strong> La distancia y el ángulo al hablar cambian la presencia y reducen golpes de aire ('pop') o exceso de agudos."
    },
    sala: {
        img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=900",
        alt: "Equipos de sonido alta fidelidad",
        titulo: "Sala y Alta Fidelidad",
        desc: "<strong>Qué ves:</strong> Sistema pensado para llenar un espacio con mayor separación. <strong>Clave práctica:</strong> Cortinas, alfombras y muebles ayudan a controlar el eco para que los diálogos y la música se entiendan mejor."
    }
};

document.querySelectorAll(".scenario-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".scenario-btn").forEach((b) => b.classList.remove("activo"));
        btn.classList.add("activo");

        const data = escenariosData[btn.dataset.escenario];
        if (!data) return;

        const imgEl = document.getElementById("img-escenario");
        const tituloEl = document.getElementById("titulo-escenario");
        const descEl = document.getElementById("desc-escenario");

        if (imgEl) {
            imgEl.src = data.img;
            imgEl.alt = data.alt;
        }
        if (tituloEl) tituloEl.textContent = data.titulo;
        if (descEl) descEl.innerHTML = data.desc;
    });
});

// --- MODO USUARIO VS ADMINISTRADOR ---
const indicadorModo = document.getElementById("indicador-modo");
const btnModoUsuario = document.getElementById("btn-modo-usuario");
const btnModoAdmin = document.getElementById("btn-modo-admin");
const panelAdmin = document.getElementById("panel-admin");
const mensajeAdmin = document.getElementById("mensaje-admin");

const camposAdmin = {
    titulo: document.getElementById("input-titulo"),
    subtitulo: document.getElementById("input-subtitulo"),
    nivel1: document.getElementById("input-nivel1"),
    nivel2: document.getElementById("input-nivel2"),
    nivel3: document.getElementById("input-nivel3"),
    consejo: document.getElementById("input-consejo"),
    videoUrl: document.getElementById("input-video-url")
};

let esAdmin = false;

function cargarContenido() {
    const datos = JSON.parse(localStorage.getItem(STORAGE_CONTENIDO)) || contenidoOriginal;

    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };

    setText("titulo-principal", datos.titulo);
    setText("subtitulo-principal", datos.subtitulo);
    setText("texto-nivel1", datos.nivel1);
    setText("texto-nivel2", datos.nivel2);
    setText("texto-nivel3", datos.nivel3);
    setText("texto-consejo", datos.consejo);

    const iframeVideo = document.getElementById("iframe-video");
    if (iframeVideo) iframeVideo.src = normalizarYoutubeEmbed(datos.videoUrl);

    if (camposAdmin.titulo) camposAdmin.titulo.value = datos.titulo;
    if (camposAdmin.subtitulo) camposAdmin.subtitulo.value = datos.subtitulo;
    if (camposAdmin.nivel1) camposAdmin.nivel1.value = datos.nivel1;
    if (camposAdmin.nivel2) camposAdmin.nivel2.value = datos.nivel2;
    if (camposAdmin.nivel3) camposAdmin.nivel3.value = datos.nivel3;
    if (camposAdmin.consejo) camposAdmin.consejo.value = datos.consejo;
    if (camposAdmin.videoUrl) camposAdmin.videoUrl.value = datos.videoUrl;
}

function activarModoUsuario() {
    esAdmin = false;
    if (panelAdmin) panelAdmin.classList.add("oculto");
    if (indicadorModo) {
        indicadorModo.textContent = "Espectador";
        indicadorModo.classList.remove("admin-activo");
    }
    if (btnModoUsuario) btnModoUsuario.classList.add("activo");
    if (btnModoAdmin) btnModoAdmin.classList.remove("activo");
    if (mensajeAdmin) mensajeAdmin.textContent = "";
    renderizarBaseDatosAdmin();
    renderizarTablasCompras();
}

function activarModoAdmin() {
    if (!esAdmin) {
        const clave = prompt("Ingresa la clave de administrador (clave: 1234):");
        if (clave !== CLAVE_ADMIN) {
            alert("Clave incorrecta. Continúas como Espectador.");
            return;
        }
    }

    esAdmin = true;
    if (panelAdmin) panelAdmin.classList.remove("oculto");
    if (indicadorModo) {
        indicadorModo.textContent = "Admin";
        indicadorModo.classList.add("admin-activo");
    }
    if (btnModoAdmin) btnModoAdmin.classList.add("activo");
    if (btnModoUsuario) btnModoUsuario.classList.remove("activo");
    renderizarBaseDatosAdmin();
    renderizarTablasCompras();
}

btnModoUsuario?.addEventListener("click", activarModoUsuario);
btnModoAdmin?.addEventListener("click", activarModoAdmin);

document.getElementById("btn-guardar-cambios")?.addEventListener("click", () => {
    const actualizado = {
        titulo: camposAdmin.titulo?.value.trim() || contenidoOriginal.titulo,
        subtitulo: camposAdmin.subtitulo?.value.trim() || contenidoOriginal.subtitulo,
        nivel1: camposAdmin.nivel1?.value.trim() || contenidoOriginal.nivel1,
        nivel2: camposAdmin.nivel2?.value.trim() || contenidoOriginal.nivel2,
        nivel3: camposAdmin.nivel3?.value.trim() || contenidoOriginal.nivel3,
        consejo: camposAdmin.consejo?.value.trim() || contenidoOriginal.consejo,
        videoUrl: normalizarYoutubeEmbed(camposAdmin.videoUrl?.value.trim() || contenidoOriginal.videoUrl)
    };

    localStorage.setItem(STORAGE_CONTENIDO, JSON.stringify(actualizado));
    cargarContenido();
    if (mensajeAdmin) mensajeAdmin.textContent = "Todos los cambios se guardaron correctamente.";
});

document.getElementById("btn-restablecer-textos")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_CONTENIDO);
    cargarContenido();
    if (mensajeAdmin) mensajeAdmin.textContent = "Contenido original restablecido.";
});

// --- EXPLORADOR DE FRECUENCIAS ---
const infoBandas = {
    graves: {
        titulo: "Graves · Cuerpo y Pegada (20 Hz – 250 Hz)",
        queEs: "Bombos, bajos eléctricos, explosiones de cine y vibración profunda.",
        solucion: "Cuando hay exceso o mala ubicación se siente un zumbido pesado que tapa las voces. Solución: aleja el subwoofer de esquinas o baja ligeramente la zona de 80–120 Hz.",
        barras: [88, 76, 62, 35, 24, 18, 15, 12]
    },
    medios: {
        titulo: "Medios · Claridad y Presencia (250 Hz – 2,000 Hz)",
        queEs: "Voces humanas, guitarras, pianos y el núcleo donde el oído identifica los instrumentos.",
        solucion: "Si faltan medios la música suena lejana o hueca; si sobran alrededor de 500–800 Hz suena encajonada como radio vieja.",
        barras: [22, 34, 68, 90, 84, 58, 30, 20]
    },
    agudos: {
        titulo: "Agudos · Detalle y Aire (2,000 Hz – 20,000 Hz)",
        queEs: "Platillos, respiraciones de voz, cuerdas metálicas y sensación de amplitud espacial.",
        solucion: "Un ajuste limpio da nitidez; en exceso provoca fatiga auditiva o sibilancia ('s' muy marcadas). Orienta los tweeters ligeramente hacia ti.",
        barras: [14, 18, 24, 32, 54, 76, 92, 85]
    }
};

const detalleFrecuencia = document.getElementById("detalle-frecuencia");
const barrasEspectro = document.querySelectorAll("#spectrum-bars span");

document.querySelectorAll(".freq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".freq-btn").forEach((b) => b.classList.remove("activo"));
        btn.classList.add("activo");

        const banda = infoBandas[btn.dataset.banda];
        if (!banda) return;

        if (detalleFrecuencia) {
            detalleFrecuencia.innerHTML = `
                <h3>${banda.titulo}</h3>
                <p><strong>Qué vive aquí:</strong> ${banda.queEs}</p>
                <p><strong>Diagnóstico rápido:</strong> ${banda.solucion}</p>
            `;
        }

        banda.barras.forEach((altura, i) => {
            if (barrasEspectro[i]) barrasEspectro[i].style.height = `${altura}%`;
        });
    });
});

// --- SIMULADOR DE AJUSTE DE TONO ---
const sliderGraves = document.getElementById("slider-graves");
const sliderMedios = document.getElementById("slider-medios");
const sliderAgudos = document.getElementById("slider-agudos");
const valGraves = document.getElementById("val-graves");
const valMedios = document.getElementById("val-medios");
const valAgudos = document.getElementById("val-agudos");
const diagnosticoEq = document.getElementById("diagnostico-eq");

function actualizarSimuladorEq() {
    if (!sliderGraves || !sliderMedios || !sliderAgudos) return;

    const g = Number(sliderGraves.value);
    const m = Number(sliderMedios.value);
    const a = Number(sliderAgudos.value);

    if (valGraves) valGraves.textContent = `${g > 0 ? "+" : ""}${g} dB`;
    if (valMedios) valMedios.textContent = `${m > 0 ? "+" : ""}${m} dB`;
    if (valAgudos) valAgudos.textContent = `${a > 0 ? "+" : ""}${a} dB`;

    let nota = "Respuesta equilibrada. Ideal para escuchar tal como se mezcló.";
    if (g >= 3 && a >= 3 && m <= 0) {
        nota = "Perfil en 'V' (más graves y brillo): suena animado en música o juegos, pero puede retrasar un poco las voces.";
    } else if (m >= 3) {
        nota = "Realce de medios: destaca diálogos, podcasts y voces principales con mucha claridad.";
    } else if (g >= 4 && m <= -2) {
        nota = "Graves muy cargados y medios recortados: puede sonar retumbante o lejano en habitaciones pequeñas.";
    } else if (a >= 4) {
        nota = "Agudos elevados: suma detalle, pero vigila la fatiga auditiva a volúmenes altos.";
    }

    if (diagnosticoEq) diagnosticoEq.innerHTML = `<strong>Balance actual:</strong> ${nota}`;
}

[sliderGraves, sliderMedios, sliderAgudos].forEach((s) => {
    s?.addEventListener("input", () => {
        document.querySelectorAll(".preset-row .pill-btn").forEach((b) => b.classList.remove("activo"));
        actualizarSimuladorEq();
    });
});

document.querySelectorAll(".preset-row .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".preset-row .pill-btn").forEach((b) => b.classList.remove("activo"));
        btn.classList.add("activo");

        const perfiles = {
            plano: { g: 0, m: 0, a: 0 },
            cine: { g: 4, m: -1, a: 2 },
            voces: { g: -2, m: 4, a: 2 }
        };
        const p = perfiles[btn.dataset.preset] || perfiles.plano;
        if (sliderGraves) sliderGraves.value = p.g;
        if (sliderMedios) sliderMedios.value = p.m;
        if (sliderAgudos) sliderAgudos.value = p.a;
        actualizarSimuladorEq();
    });
});

// --- ENCUESTA / EVALUADOR -> BASE DE DATOS (SOLO ADMIN VE LOS REGISTROS) ---
const formConfig = document.getElementById("form-configuracion");
const resultadoEvaluacion = document.getElementById("resultado-evaluacion");

function evaluarConfiguracion(espacio, sistema, watts) {
    let diagnostico = "";

    if (espacio === "pequeno" && watts > 250) {
        diagnostico = "Potencia sobrada para un cuarto pequeño: controla el volumen y cuida rebotes de graves.";
    } else if (espacio === "grande" && watts < 100) {
        diagnostico = "Potencia justa para un salón grande: puede perder impacto a distancia.";
    } else {
        diagnostico = "Relación equilibrada entre tamaño de habitación y potencia RMS.";
    }

    const extraSistema = {
        "2-vias": "Ideal para escucha cercana y versatilidad diaria.",
        "3-vias": "Excelente separación entre voces, medios y graves.",
        "subwoofer": "Gran extensión de bajos; calibra el cruce (crossover) cerca de 80 Hz."
    };

    return `${diagnostico} ${extraSistema[sistema] || ""}`;
}

function obtenerRegistrosDB() {
    return JSON.parse(localStorage.getItem(STORAGE_SETUPS)) || [];
}

function guardarRegistrosDB(registros) {
    localStorage.setItem(STORAGE_SETUPS, JSON.stringify(registros));
}

function renderizarBaseDatosAdmin() {
    const tbody = document.getElementById("tabla-db-admin");
    if (!tbody || !esAdmin) return;

    const registros = obtenerRegistrosDB();
    tbody.innerHTML = "";

    if (!registros.length) {
        tbody.innerHTML = `<tr><td colspan="7">No hay registros en la base de datos todavía.</td></tr>`;
        return;
    }

    registros.forEach((item, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.fecha || "Sin fecha"}</td>
            <td><strong>${item.nombre}</strong></td>
            <td>${item.espacio}</td>
            <td>${item.sistema}</td>
            <td>${item.watts} W</td>
            <td>${item.evaluacion}</td>
            <td><button type="button" class="btn-borrar" data-idx="${idx}">Eliminar</button></td>
        `;
        tbody.appendChild(tr);
    });

    tbody.querySelectorAll(".btn-borrar").forEach((btn) => {
        btn.addEventListener("click", () => {
            const i = Number(btn.dataset.idx);
            const actualizados = obtenerRegistrosDB().filter((_, index) => index !== i);
            guardarRegistrosDB(actualizados);
            renderizarBaseDatosAdmin();
        });
    });
}

document.getElementById("btn-vaciar-db")?.addEventListener("click", () => {
    if (!esAdmin) return;
    if (!confirm("¿Seguro que deseas borrar todos los registros de la base de datos?")) return;
    guardarRegistrosDB([]);
    renderizarBaseDatosAdmin();
});

document.getElementById("btn-exportar-csv")?.addEventListener("click", () => {
    if (!esAdmin) return;
    const registros = obtenerRegistrosDB();
    if (!registros.length) {
        alert("No hay registros para exportar.");
        return;
    }

    const filas = [
        ["Fecha", "Usuario/Setup", "Espacio", "Sistema", "Watts RMS", "Diagnostico"],
        ...registros.map((r) => [
            `"${r.fecha || ""}"`,
            `"${r.nombre}"`,
            `"${r.espacio}"`,
            `"${r.sistema}"`,
            r.watts,
            `"${r.evaluacion}"`
        ])
    ];

    const csv = filas.map((f) => f.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "base_datos_encuesta_audio.csv";
    link.click();
    URL.revokeObjectURL(url);
});

formConfig?.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre-setup")?.value.trim();
    const espacio = document.getElementById("tamano-espacio")?.value;
    const sistema = document.getElementById("tipo-sistema")?.value;
    const watts = Number(document.getElementById("potencia-rms")?.value);

    if (!nombre || !watts || watts <= 0) return;

    const evaluacion = evaluarConfiguracion(espacio, sistema, watts);
    const fecha = new Date().toLocaleString("es-MX");

    if (resultadoEvaluacion) {
        resultadoEvaluacion.classList.remove("oculto");
        resultadoEvaluacion.innerHTML = `
            <strong>Tu diagnóstico:</strong> ${evaluacion}<br>
            <small>Respuesta guardada en la base de datos (visible solo para el administrador).</small>
        `;
    }

    const registros = obtenerRegistrosDB();
    registros.unshift({ fecha, nombre, espacio, sistema, watts, evaluacion });
    guardarRegistrosDB(registros);

    if (esAdmin) {
        renderizarBaseDatosAdmin();
    }

    formConfig.reset();
});

// --- CHECKLIST INTERACTIVO ---
const checksAudio = document.querySelectorAll(".check-audio");
const progresoChecklist = document.getElementById("progreso-checklist");

checksAudio.forEach((chk) => {
    chk.addEventListener("change", () => {
        const marcados = document.querySelectorAll(".check-audio:checked").length;
        if (progresoChecklist) progresoChecklist.textContent = `${marcados} / ${checksAudio.length} listos`;
    });
});

// --- TIENDA + BASE DE DATOS DE CLIENTES Y COMPRAS ---
const productosTienda = [
    {
        id: 1,
        nombre: "Amplificador Estéreo 200W RMS",
        categoria: "Amplificación",
        precio: 2450.00,
        stock: 8,
        img: "img/amplificador.jpg",
        descripcion: "Potencia limpia para bocinas pasivas en sala o estudio con control de graves y agudos."
    },
    {
        id: 2,
        nombre: "Subwoofer Activo 10 Pulgadas",
        categoria: "Graves",
        precio: 3890.00,
        stock: 5,
        img: "img/subwoofer.jpg",
        descripcion: "Respuesta profunda de 28 Hz a 180 Hz para cine en casa y música con pegada."
    },
    {
        id: 3,
        nombre: "Par de Monitores de Estudio 2 Vías",
        categoria: "Bocinas",
        precio: 3190.00,
        stock: 10,
        img: "img/monitores.jpg",
        descripcion: "Imagen estéreo precisa y medios claros para escritorio, mezcla o escucha cercana."
    },
    {
        id: 4,
        nombre: "Ecualizador Gráfico 10 Bandas",
        categoria: "Procesamiento",
        precio: 1350.00,
        stock: 7,
        img: "img/ecualizador.jpg",
        descripcion: "Ajuste fino de frecuencias para corregir rebotes de sala o resaltar voces."
    },
    {
        id: 5,
        nombre: "Micrófono de Condensador para Voz",
        categoria: "Audio Personal",
        precio: 1890.00,
        stock: 9,
        img: "img/microfono.jpg",
        descripcion: "Captura detallada de voz, locución y streaming con respuesta cálida y clara."
    },
    {
        id: 6,
        nombre: "Audífonos de Monitoreo Cerrados",
        categoria: "Audio Personal",
        precio: 1490.00,
        stock: 14,
        img: "img/audifonos.jpg",
        descripcion: "Aislamiento acústico cómodo para revisar mezclas y escuchar detalles sin molestar."
    },
    {
        id: 7,
        nombre: "Bocina Portátil Bluetooth Alta Potencia",
        categoria: "Bocinas",
        precio: 2290.00,
        stock: 6,
        img: "img/bocina-portatil.jpg",
        descripcion: "Sonido envolvente para reuniones, patio o desplazamientos con batería de larga duración."
    },
    {
        id: 8,
        nombre: "Interfaz de Audio USB 2 Canales",
        categoria: "Procesamiento",
        precio: 2750.00,
        stock: 4,
        img: "img/interfaz-audio.jpg",
        descripcion: "Conversión digital limpia de baja latencia para conectar micrófonos e instrumentos a PC."
    }
];

let categoriaActivaTienda = "Todos";

const catalogoTiendaEl = document.getElementById("catalogo-tienda");
const selectProductoEl = document.getElementById("compra-producto");
const inputCantidadEl = document.getElementById("compra-cantidad");
const inputTarjetaEl = document.getElementById("compra-tarjeta");
const totalPreviewEl = document.getElementById("total-compra-preview");
const resumenProductoEl = document.getElementById("resumen-producto-seleccionado");
const formCompraEl = document.getElementById("form-compra-tienda");
const mensajeCompraEl = document.getElementById("mensaje-compra");

function formatearMoneda(valor) {
    return Number(valor || 0).toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });
}

function obtenerComprasDB() {
    return JSON.parse(localStorage.getItem(STORAGE_COMPRAS)) || [];
}

function guardarComprasDB(lista) {
    localStorage.setItem(STORAGE_COMPRAS, JSON.stringify(lista));
}

function poblarSelectProductos() {
    if (!selectProductoEl) return;
    const seleccionAnterior = selectProductoEl.value;
    selectProductoEl.innerHTML = "";

    productosTienda.forEach((prod) => {
        const opt = document.createElement("option");
        opt.value = prod.id;
        opt.textContent = `${prod.nombre} - ${formatearMoneda(prod.precio)}`;
        selectProductoEl.appendChild(opt);
    });

    if (seleccionAnterior) {
        selectProductoEl.value = seleccionAnterior;
    }
}

function renderizarCatalogoTienda() {
    if (!catalogoTiendaEl) return;

    poblarSelectProductos();
    catalogoTiendaEl.innerHTML = "";

    const filtrados = categoriaActivaTienda === "Todos"
        ? productosTienda
        : productosTienda.filter((p) => p.categoria === categoriaActivaTienda);

    filtrados.forEach((prod) => {
        const card = document.createElement("div");
        card.className = "mini-glass producto-card";
        card.innerHTML = `
            <img src="${prod.img}" alt="${prod.nombre}" class="producto-img" loading="lazy" onerror="this.onerror=null;this.src='img/monitores.jpg';">
            <div class="producto-body">
                <div>
                    <span class="nivel-tag">${prod.categoria}</span>
                    <h3>${prod.nombre}</h3>
                    <p>${prod.descripcion}</p>
                </div>
                <div>
                    <p class="producto-precio">${formatearMoneda(prod.precio)}</p>
                    <p class="producto-stock">Disponibles: ${prod.stock}</p>
                    <button type="button" class="btn-primary btn-seleccionar-prod" data-id="${prod.id}" style="margin-top: 12px; padding: 8px 16px; font-size: 0.85rem;">
                        Comprar
                    </button>
                </div>
            </div>
        `;
        catalogoTiendaEl.appendChild(card);
    });

    catalogoTiendaEl.querySelectorAll(".btn-seleccionar-prod").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = Number(btn.dataset.id);
            if (selectProductoEl) selectProductoEl.value = String(id);
            actualizarTotalCompra();
            document.getElementById("seccion-checkout")?.scrollIntoView({ behavior: "smooth" });
        });
    });

    actualizarTotalCompra();
}

document.querySelectorAll(".filtro-prod").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filtro-prod").forEach((b) => b.classList.remove("activo"));
        btn.classList.add("activo");
        categoriaActivaTienda = btn.dataset.categoria || "Todos";
        renderizarCatalogoTienda();
    });
});

function actualizarTotalCompra() {
    if (!selectProductoEl || !inputCantidadEl) return;

    const prod = productosTienda.find((p) => p.id === Number(selectProductoEl.value)) || productosTienda[0];
    const cantidad = Math.max(1, Number(inputCantidadEl.value) || 1);
    const total = (prod ? prod.precio : 0) * cantidad;

    if (resumenProductoEl && prod) {
        resumenProductoEl.innerHTML = `Seleccionado: <strong>${prod.nombre}</strong> (${formatearMoneda(prod.precio)} c/u)`;
    }
    if (totalPreviewEl) {
        totalPreviewEl.innerHTML = `Total a pagar: <strong>${formatearMoneda(total)}</strong>`;
    }
}

inputTarjetaEl?.addEventListener("input", () => {
    const limpio = inputTarjetaEl.value.replace(/\D/g, "").slice(0, 16);
    const agrupado = limpio.match(/.{1,4}/g);
    inputTarjetaEl.value = agrupado ? agrupado.join(" ") : "";
});

selectProductoEl?.addEventListener("change", actualizarTotalCompra);
inputCantidadEl?.addEventListener("input", actualizarTotalCompra);

function renderizarTablasCompras() {
    const compras = obtenerComprasDB();
    const tbodyUsuario = document.getElementById("tabla-compras-usuario");
    const tbodyAdmin = document.getElementById("tabla-compras-admin");

    if (tbodyUsuario) {
        tbodyUsuario.innerHTML = "";
        if (!compras.length) {
            tbodyUsuario.innerHTML = `<tr><td colspan="6">Aún no hay compras registradas.</td></tr>`;
        } else {
            compras.forEach((c) => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${c.fecha}</td>
                    <td><strong>${c.cliente}</strong></td>
                    <td>${c.numeroCuenta}</td>
                    <td>•••• ${c.terminacionTarjeta}</td>
                    <td>${c.producto} (x${c.cantidad})</td>
                    <td>${formatearMoneda(c.total)}</td>
                `;
                tbodyUsuario.appendChild(tr);
            });
        }
    }

    if (tbodyAdmin && esAdmin) {
        tbodyAdmin.innerHTML = "";
        if (!compras.length) {
            tbodyAdmin.innerHTML = `<tr><td colspan="8">No hay compras en la base de datos.</td></tr>`;
        } else {
            compras.forEach((c, idx) => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${c.fecha}</td>
                    <td><strong>${c.cliente}</strong></td>
                    <td>${c.numeroCuenta}</td>
                    <td>•••• ${c.terminacionTarjeta}</td>
                    <td>${c.producto}</td>
                    <td>${c.cantidad}</td>
                    <td>${formatearMoneda(c.total)}</td>
                    <td><button type="button" class="btn-borrar btn-borrar-compra" data-idx="${idx}">Eliminar</button></td>
                `;
                tbodyAdmin.appendChild(tr);
            });

            tbodyAdmin.querySelectorAll(".btn-borrar-compra").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const i = Number(btn.dataset.idx);
                    const actualizadas = obtenerComprasDB().filter((_, index) => index !== i);
                    guardarComprasDB(actualizadas);
                    renderizarTablasCompras();
                });
            });
        }
    }
}

async function enviarCompraMySQL(registro) {
    if (!USAR_BACKEND_MYSQL) return;
    const resp = await fetch(URL_GUARDAR_COMPRA, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registro)
    });
    if (!resp.ok) {
        throw new Error("No se pudo guardar en el servidor MySQL.");
    }
}

formCompraEl?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const prod = productosTienda.find((p) => p.id === Number(selectProductoEl?.value)) || productosTienda[0];
    const cantidad = Math.max(1, Number(inputCantidadEl?.value) || 1);
    const cliente = document.getElementById("compra-cliente")?.value.trim();
    const correo = document.getElementById("compra-correo")?.value.trim();
    const numeroCuenta = document.getElementById("compra-cuenta")?.value.trim();
    const tarjetaLimpia = (inputTarjetaEl?.value || "").replace(/\D/g, "");

    if (!prod || !cliente || !numeroCuenta || tarjetaLimpia.length < 4) {
        if (mensajeCompraEl) {
            mensajeCompraEl.classList.remove("oculto");
            mensajeCompraEl.innerHTML = "<strong>Revisa los datos:</strong> ingresa nombre, número de cuenta y al menos 4 dígitos de tarjeta.";
        }
        return;
    }

    const terminacionTarjeta = tarjetaLimpia.slice(-4);
    const total = Number((prod.precio * cantidad).toFixed(2));
    const fecha = new Date().toLocaleString("es-MX");

    const nuevaCompra = {
        fecha,
        cliente,
        correo,
        numeroCuenta,
        terminacionTarjeta,
        tarjetaCompletaDemo: tarjetaLimpia,
        producto: prod.nombre,
        cantidad,
        precioUnitario: prod.precio,
        total
    };

    const lista = obtenerComprasDB();
    lista.unshift(nuevaCompra);
    guardarComprasDB(lista);
    renderizarTablasCompras();

    try {
        await enviarCompraMySQL(nuevaCompra);
    } catch (err) {
        console.warn(err.message);
    }

    if (mensajeCompraEl) {
        mensajeCompraEl.classList.remove("oculto");
        mensajeCompraEl.innerHTML = `
            <strong>¡Compra registrada!</strong><br>
            Cliente: ${cliente} · Cuenta: <strong>${numeroCuenta}</strong> · Tarjeta: <strong>•••• ${terminacionTarjeta}</strong><br>
            Producto: ${prod.nombre} (x${cantidad}) · Total: <strong>${formatearMoneda(total)}</strong>
        `;
    }

    formCompraEl.reset();
    if (inputCantidadEl) inputCantidadEl.value = "1";
    actualizarTotalCompra();
});

document.getElementById("btn-vaciar-compras")?.addEventListener("click", () => {
    if (!esAdmin) return;
    if (!confirm("¿Borrar todos los registros de compras?")) return;
    guardarComprasDB([]);
    renderizarTablasCompras();
});

document.getElementById("btn-exportar-compras-csv")?.addEventListener("click", () => {
    if (!esAdmin) return;
    const compras = obtenerComprasDB();
    if (!compras.length) {
        alert("No hay compras para exportar.");
        return;
    }

    const filas = [
        ["Fecha", "Cliente", "Correo", "Numero Cuenta", "Terminacion Tarjeta", "Producto", "Cantidad", "Total"],
        ...compras.map((c) => [
            `"${c.fecha}"`,
            `"${c.cliente}"`,
            `"${c.correo || ""}"`,
            `"${c.numeroCuenta}"`,
            `"${c.terminacionTarjeta}"`,
            `"${c.producto}"`,
            c.cantidad,
            c.total
        ])
    ];

    const csv = filas.map((f) => f.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "compras_audiostudio.csv";
    link.click();
    URL.revokeObjectURL(url);
});

// --- INICIALIZACIÓN ---
cargarContenido();
actualizarSimuladorEq();
renderizarCatalogoTienda();
renderizarTablasCompras();