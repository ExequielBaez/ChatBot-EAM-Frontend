import axios from 'axios';

//const API_BASE_URL = 'http://localhost:9698/v1/api/datos';
const API_BASE_URL = 'http://apijava:9698/v1/api/datos';

export async function crearRegistroUsuario(nombre, telefono, eleccion) {
    try {
        const response = await axios.post(`${API_BASE_URL}`, {
            name: nombre,
            cellPhone: telefono,
            chooseOption: eleccion  // La opción que eligió (1,2,3 o 4)
        }, {
            headers: { 'Content-Type': 'application/json' },
            timeout: 5000 // 5 segundos máximo
        });
        
        console.log(`✅ Usuario guardado: ${nombre} - ${telefono} - Opción: ${eleccion}`);
        return { success: true, data: response.data };
        
    } catch (error) {
        console.error(`❌ Error al guardar usuario ❌: ${error.message}`);
        return { success: false, error: error.message };
    }
}


export default { crearRegistroUsuario };