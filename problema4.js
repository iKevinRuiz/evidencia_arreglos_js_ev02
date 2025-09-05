"use strict";

const fs = require("fs");
const path = require("path");

const RUTA = path.join(__dirname, "data", "usuarios.json");

// ===== Estilos (solo para salida bonita, sin dependencias) =====
const C = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  gray: "\x1b[90m",
};
const ok = (m) => console.log(`${C.green}✅ ${m}${C.reset}`);
const warn = (m) => console.log(`${C.yellow}⚠️  ${m}${C.reset}`);
const err = (m) => console.log(`${C.red}✖ ${m}${C.reset}`);

// ===== Helpers de archivo =====
function ensureDataFile() {
  const dir = path.dirname(RUTA);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(RUTA)) fs.writeFileSync(RUTA, "[]", "utf8");
}

function leerUsuarios() {
  ensureDataFile();
  try {
    const txt = fs.readFileSync(RUTA, "utf8") || "[]";
    const data = JSON.parse(txt);
    return Array.isArray(data) ? data : [];
  } catch {
    warn("usuarios.json estaba corrupto. Se usará una lista vacía.");
    return [];
  }
}

function guardarUsuarios(lista) {
  fs.writeFileSync(RUTA, JSON.stringify(lista, null, 2), "utf8");
}

// ===== Operaciones =====
function agregar(nombre, email) {
  const lista = leerUsuarios();
  if (!nombre || !email) {
    return err('Uso: node problema4.js add "Nombre" correo@dominio');
  }
  if (lista.some((u) => u.email === email)) {
    return warn("Ya existe un usuario con ese email.");
  }
  lista.push({ nombre, email });
  guardarUsuarios(lista);
  ok("Usuario agregado.");
}

function actualizar(email, campo, valor) {
  const lista = leerUsuarios();
  if (!email || !campo || !valor) {
    return err("Uso: node problema4.js update correo@dominio campo valor");
  }
  const idx = lista.findIndex((u) => u.email === email);
  if (idx === -1) return warn("Usuario no encontrado.");
  lista[idx][campo] = valor;
  guardarUsuarios(lista);
  ok("Usuario actualizado.");
}

function eliminar(email) {
  const lista = leerUsuarios();
  if (!email) {
    return err("Uso: node problema4.js delete correo@dominio");
  }
  const nueva = lista.filter((u) => u.email !== email);
  if (nueva.length === lista.length) return warn("Usuario no encontrado.");
  guardarUsuarios(nueva);
  ok("Usuario eliminado.");
}

function listar() {
  const lista = leerUsuarios();
  console.log(`${C.bold}👥 Usuarios${C.reset}`);
  if (lista.length === 0) {
    console.log(C.gray + "(sin registros)" + C.reset);
    return;
  }
  console.table(lista);
  console.log(C.dim + `Total: ${lista.length}` + C.reset);
}

// ===== Ayuda CLI (cuando corres sin comando) =====
function mostrarAyuda() {
  const linea = "─".repeat(56);
  console.log(`${C.cyan}${linea}${C.reset}`);
  console.log(`${C.bold}  CRUD de usuarios (nombre y email)${C.reset}`);
  console.log(`${C.cyan}${linea}${C.reset}`);
  console.log(`
${C.bold}Uso:${C.reset} node problema4.js <comando> [args]

${C.bold}Comandos:${C.reset}
  ${C.cyan}list${C.reset}                         Lista usuarios
  ${C.cyan}add${C.reset} "${C.dim}Nombre Completo${C.reset}" ${C.dim}correo@dominio${C.reset}
  ${C.cyan}update${C.reset} ${C.dim}correo@dominio campo valor${C.reset}
  ${C.cyan}delete${C.reset} ${C.dim}correo@dominio${C.reset}

${C.bold}Ejemplos:${C.reset}
  node problema4.js list
  node problema4.js add "Kevin Ruiz" kevinruiz.inf@gmail.com
  node problema4.js update Kevinruiz.inf@gmail.com nombre "Kevin R."
  node problema4.js delete Kevinruiz.inf@gmail.com
`);
}

// ===== CLI =====
(function cli() {
  const [,, comando, ...args] = process.argv;
  switch ((comando || "").toLowerCase()) {
    case "add": {
      const [nombre, email] = args;
      agregar(nombre, email);
      break;
    }
    case "update": {
      const [email, campo, ...valorArr] = args;
      const valor = (valorArr || []).join(" ").trim();
      actualizar(email, campo, valor);
      break;
    }
    case "delete": {
      const [email] = args;
      eliminar(email);
      break;
    }
    case "list":
      listar();
      break;
    case "help":
    case "-h":
    case "--help":
    default:
      mostrarAyuda();
      break;
  }
})();
