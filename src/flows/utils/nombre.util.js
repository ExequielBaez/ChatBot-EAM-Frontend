
const nombresStorage = new Map()

/**
 * Guarda el nombre de un usuario
 */
export const setNombre = (userId, nombre) => {
    if (!userId) return false
    nombresStorage.set(userId, nombre)
    console.log(`✅ Nombre guardado para ${userId}: ${nombre}`)
    return true
}

/**
 * Obtiene el nombre de un usuario
 */
export const getNombre = (userId) => {
    if (!userId) return "Candidato/a"
    return nombresStorage.get(userId) || "Candidato/a"
}

/**
 * Limpia y formatea un nombre
 */
export const limpiarNombre = (nombre) => {
    if (!nombre || typeof nombre !== 'string') return "Candidato/a"
    
    // Eliminar caracteres especiales y espacios extras
    const nombreLimpio = nombre
        .trim()
        .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s\-']/g, '')
        .replace(/\s+/g, ' ')
    
    if (!nombreLimpio || nombreLimpio.length === 0) return "Candidato/a"
    
    // Formatear: cada palabra con mayúscula inicial
    return nombreLimpio
        .toLowerCase()
        .split(' ')
        .filter(p => p.trim() !== '')
        .map(p => p[0].toUpperCase() + p.slice(1))
        .join(' ')
}

/**
 * Elimina el nombre de un usuario
 */
export const deleteNombre = (userId) => {
    if (!userId) return false
    
    const eliminado = nombresStorage.delete(userId)
    console.log(`🗑️ Nombre eliminado para ${userId}: ${eliminado}`)
    return eliminado
}

export default { setNombre, getNombre, limpiarNombre, deleteNombre }

