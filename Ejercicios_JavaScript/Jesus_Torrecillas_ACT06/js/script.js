let usuaris = JSON.parse(localStorage.getItem("usuaris")) || ["Anna", "Marc"];
let tasques = JSON.parse(localStorage.getItem("tasques")) || [
  { id: 1, titol: "Fer HTML", desc: "Estructura bàsica", usuari: "Anna", estat: "Pendents" },
  { id: 2, titol: "Fer CSS", desc: "Colors i panells", usuari: "Marc", estat: "En curs" }
];

const rolSelect = document.getElementById("rolSelect");
const zonaUsuari = document.getElementById("zonaUsuari");
const usuariActiuSelect = document.getElementById("usuariActiuSelect");
const nomUsuariActual = document.getElementById("nomUsuariActual");
const nouUsuariInput = document.getElementById("nouUsuariInput");
const registrarBtn = document.getElementById("registrarBtn");

const vistaAdmin = document.getElementById("vistaAdmin");
const vistaUsuari = document.getElementById("vistaUsuari");
const mostrarFormBtn = document.getElementById("mostrarFormBtn");
const formTasca = document.getElementById("formTasca");
const editId = document.getElementById("editId");
const titolInput = document.getElementById("titolInput");
const descInput = document.getElementById("descInput");
const assignatSelect = document.getElementById("assignatSelect");
const estatSelect = document.getElementById("estatSelect");
const taulaTasques = document.getElementById("taulaTasques");

function guardar() {
  localStorage.setItem("usuaris", JSON.stringify(usuaris));
  localStorage.setItem("tasques", JSON.stringify(tasques));
}

function classeEstat(estat) {
  return estat.toLowerCase().replace(" ", "-");
}

function pintarUsuaris() {
  usuariActiuSelect.innerHTML = "";
  assignatSelect.innerHTML = "";

  usuaris.forEach((u) => {
    const op1 = document.createElement("option");
    op1.value = u;
    op1.textContent = u;
    usuariActiuSelect.appendChild(op1);

    const op2 = document.createElement("option");
    op2.value = u;
    op2.textContent = u;
    assignatSelect.appendChild(op2);
  });

  nomUsuariActual.textContent = usuariActiuSelect.value || "";
}

function pintarTot() {
  if (rolSelect.value === "admin") {
    vistaAdmin.classList.remove("ocult");
    vistaUsuari.classList.add("ocult");
    zonaUsuari.classList.add("ocult");
    pintarTaula();
  } else {
    vistaAdmin.classList.add("ocult");
    vistaUsuari.classList.remove("ocult");
    zonaUsuari.classList.remove("ocult");
    formTasca.classList.add("ocult");
    nomUsuariActual.textContent = usuariActiuSelect.value;
    pintarPanells();
  }
}

function pintarTaula() {
  taulaTasques.innerHTML = "";

  tasques.forEach((t) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${t.titol}</td>
      <td>${t.desc}</td>
      <td>${t.usuari}</td>
      <td>${t.estat}</td>
      <td>
        <button onclick="editarTasca(${t.id})">Editar</button>
        <button onclick="esborrarTasca(${t.id})">Esborrar</button>
      </td>
    `;
    taulaTasques.appendChild(fila);
  });
}

function pintarPanells() {
  document.querySelectorAll(".llista").forEach((llista) => {
    llista.innerHTML = "";
  });

  const usuariActual = usuariActiuSelect.value;
  const mevesTasques = tasques.filter((t) => t.usuari === usuariActual);

  mevesTasques.forEach((t) => {
    const llista = document.querySelector(`.llista[data-estat="${t.estat}"]`);
    const card = document.createElement("div");
    card.className = `tasca ${classeEstat(t.estat)}`;
    card.draggable = true;
    card.dataset.id = t.id;
    card.innerHTML = `
      <strong>${t.titol}</strong>
      <p>${t.desc}</p>
      <small>${t.usuari} - ${t.estat}</small>
    `;

    card.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", String(t.id));
    });

    llista.appendChild(card);
  });
}

registrarBtn.addEventListener("click", () => {
  const nom = nouUsuariInput.value.trim();
  if (!nom || usuaris.includes(nom)) return;
  usuaris.push(nom);
  guardar();
  pintarUsuaris();
  usuariActiuSelect.value = nom;
  nouUsuariInput.value = "";
  pintarTot();
});

mostrarFormBtn.addEventListener("click", () => {
  editId.value = "";
  formTasca.reset();
  formTasca.classList.remove("ocult");
});

formTasca.addEventListener("submit", (e) => {
  e.preventDefault();

  const dades = {
    titol: titolInput.value.trim(),
    desc: descInput.value.trim(),
    usuari: assignatSelect.value,
    estat: estatSelect.value
  };

  if (editId.value) {
    tasques = tasques.map((t) =>
      t.id === Number(editId.value) ? { ...t, ...dades } : t
    );
  } else {
    tasques.push({ id: Date.now(), ...dades });
  }

  guardar();
  formTasca.reset();
  formTasca.classList.add("ocult");
  pintarTaula();
});

window.editarTasca = function (id) {
  const t = tasques.find((item) => item.id === id);
  if (!t) return;
  editId.value = t.id;
  titolInput.value = t.titol;
  descInput.value = t.desc;
  assignatSelect.value = t.usuari;
  estatSelect.value = t.estat;
  formTasca.classList.remove("ocult");
};

window.esborrarTasca = function (id) {
  tasques = tasques.filter((item) => item.id !== id);
  guardar();
  pintarTaula();
};

document.querySelectorAll(".panell").forEach((panell) => {
  panell.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  panell.addEventListener("drop", (e) => {
    e.preventDefault();
    const id = Number(e.dataTransfer.getData("text/plain"));
    const nouEstat = panell.dataset.estat;
    const t = tasques.find(
      (item) => item.id === id && item.usuari === usuariActiuSelect.value
    );
    if (t) {
      t.estat = nouEstat;
      guardar();
      pintarPanells();
    }
  });
});

rolSelect.addEventListener("change", pintarTot);
usuariActiuSelect.addEventListener("change", pintarPanells);

pintarUsuaris();
pintarTot();