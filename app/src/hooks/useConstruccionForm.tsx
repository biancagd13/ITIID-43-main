import { useReducer } from "react";
// Importar useConstruccionApi (asumiendo que tiene funciones async)
import { useConstruccionApi } from "./useConstruccionApi"; 
// Nota: Aquí faltarían interfaces de tipado para usar el hook, pero se asumen que ya están definidas.

// Interfaz para la data del formulario
export interface FormConstruccionData{
    id_construccion: number;
    nombre_propietario: string;
    curp: string;
    rfc: string;
    direccion_pedido: string;
    uso_sueldo: string;
    superficie_terreno: string;
    superficie_construir: string;
    tiempo_obra: string;
    numero_niveles: number;
    arquitecto_responsable: string;
    numero_cedula_profesional: number;
    telefono_arquitecto: string;
    correo: string;
    plano_aprobado: string;
    permiso_ambiental: string;
    avaluo_terreno: number;
    valor_construccion: string;
    firma_solicitante: string;
    firma_director_obra: string;
    fecha_aprobacion: string;
    plano_terreno: string;
    croquis_construccion: string;
    foto_pedido: string;
    ine_propietario: string;
    comporobante_domicilio: string;
    foto_avance_obra: string;
    [key: string]: any; // Añadido para compatibilidad con el reducer
}

// Interfaz para el resultado del hook
export interface UseConstruccionFormResult {
    state: FormConstruccionData;
    handleInputChange: ( fieldName: keyof FormConstruccionData, value: string | number | boolean ) => void;
    handleSubmit: () => Promise<void>; 
    handleDelete: () => Promise<void>; 
}


// CORRECCIÓN PRINCIPAL: Usamos 'export const' con el nombre correcto en minúscula.
export const useConstruccionForm = (): UseConstruccionFormResult => {

    // Cambiado: useEmpresaApi -> useConstruccionApi
    const { createConstruccion, updateConstruccion, deleteConstruccion } = useConstruccionApi();

    // Reemplazo de campos de empresa por campos de construcción
    const initialForm: FormConstruccionData = {
        id_construccion: 0, 
        nombre_propietario: '',
        curp: '',
        rfc: '',
        direccion_pedido: '',
        uso_sueldo: '',
        superficie_terreno: '',
        superficie_construir: '',
        tiempo_obra: '',
        numero_niveles: 0, // Tipo number
        arquitecto_responsable: '',
        numero_cedula_profesional: 0, // Tipo number
        telefono_arquitecto: '',
        correo: '',
        plano_aprobado: '',
        permiso_ambiental: '',
        avaluo_terreno: 0, // Tipo number
        valor_construccion: '',
        firma_solicitante: '',
        firma_director_obra: '',
        fecha_aprobacion: '', 
        plano_terreno: '',
        croquis_construccion: '',
        foto_pedido: '',
        ine_propietario: '',
        comporobante_domicilio: '',
        foto_avance_obra: '',
    }

    // Cambiado: FormEmpresaData -> FormConstruccionData
    type Action = { type: "handleInputChange", payload: { fieldName: keyof FormConstruccionData, value: string | number | boolean } };

    // Cambiado: FormEmpresaData -> FormConstruccionData
    const formReducer = ( state: FormConstruccionData, action: Action ): FormConstruccionData => {
        switch( action.type ){
            case "handleInputChange":
                return {
                    ...state,
                    [action.payload.fieldName] : action.payload.value
                }
            default:
                return state;
        }
    }

    const [ state, dispatch ] = useReducer(formReducer, initialForm);

    // Cambiado: FormEmpresaData -> FormConstruccionData
    const handleInputChange = ( fieldName: keyof FormConstruccionData, value: string | number | boolean ) => {
        dispatch({ type: "handleInputChange", payload: { fieldName, value } });
    }

    // CORRECCIÓN DE ROBUSTEZ: Añadir try...catch para manejar errores de la API.
    const handleSubmit = async () => {
        try {
            // Cambiado: id_empresa -> id_construccion
            if ( state.id_construccion === 0 ) {
                // Cambiado: createEmpresa -> createConstruccion
                await createConstruccion(state);
            } else {
                // Cambiado: updateEmpresa -> updateConstruccion
                await updateConstruccion(state);
            }
            // Opcional: Mostrar un toast de éxito aquí
        } catch (error) {
            // Cambiado: "Error al guardar la empresa:" -> "Error al guardar la construcción:"
            console.error("Error al guardar la construcción:", error);
            // Mostrar una alerta de error al usuario aquí
            throw error; 
        }
    } 

    // CORRECCIÓN DE ROBUSTEZ: Añadir try...catch para manejar errores de la API.
    const handleDelete = async () => {
        
        // <--- CORRECCIÓN CLAVE: Usar 'id_construccion' (minúsculas) en AMBOS lados ---
        // Cambiado: id_empresa -> id_construccion
        if (!state.id_construccion || state.id_construccion === 0) {
            // Cambiado: "Intento de borrado con ID inválido:" -> "Intento de borrado con ID inválido:" (referencia a construcción)
            console.error("Intento de borrado con ID inválido:", state.id_construccion);
            throw new Error("No se puede borrar un registro sin ID válido.");
        }
        // <--- FIN DE LA CORRECCIÓN ---

        try {
            // <--- CORRECCIÓN CLAVE: Usar 'id_construccion' (minúsculas) aquí también ---
            // Cambiado: deleteEmpresa -> deleteConstruccion
            // Cambiado: state.id_empresa -> state.id_construccion
            await deleteConstruccion(state.id_construccion); 
            // Opcional: Mostrar un toast de éxito aquí
        } catch (error) {
            // Cambiado: "Error al eliminar la empresa:" -> "Error al eliminar la construcción:"
            console.error("Error al eliminar la construcción:", error);
            // Mostrar una alerta de error al usuario aquí
            throw error;
        }
    }

    return { state, handleInputChange, handleSubmit, handleDelete };
}