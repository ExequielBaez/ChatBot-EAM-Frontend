
let nombresGuardados = {};

export const setNombre = (userId, nombre) => {
    nombresGuardados[userId] = nombre;
}

export const getNombre = (userId) => {
    return nombresGuardados[userId] || "Usuario"; // Devuelve "Usuario" si no existe
};

export const deleteNombre = (userId) => {
    delete nombresGuardados[userId];
};

export default { getNombre, setNombre, deleteNombre};
