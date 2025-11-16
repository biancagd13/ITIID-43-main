import { useReducer } from "react";
// Importar useEmpresaApi (asumiendo que tiene funciones async)
import { useEmpresaApi } from "./useEmpresaApi"; 
// Nota: Aquí faltarían interfaces de tipado para usar el hook, pero se asumen que ya están definidas.

// Interfaz para la data del formulario
export interface FormEmpresaData{
    id_empresa: number;
    razon_social: string;
    rfc: string;
    fecha_constitucion: string;
    representante_legal: string;
    curp: string;
    domicilio_fiscal: string;
    telefono: string;
    correo_contanco: string;
    actividad_economica: string;
    capital_social: string;
    numero_empleados: number; 
    banco_principal: string;
    sitio_web: string;
    regimen_fiscal: string;
    nombre_notario: string;
    acta_constitutiva: string;
    rfc_empresa: string;
    identificacion_representante: string;
    comprobante_domicilio_fiscal: string;
    poder_notarial: string;
    logo_corporativo: string;
    [key: string]: any; // Añadido para compatibilidad con el reducer
}

// Interfaz para el resultado del hook
export interface UseEmpresaFormResult {
    state: FormEmpresaData;
    handleInputChange: ( fieldName: keyof FormEmpresaData, value: string | number | boolean ) => void;
    handleSubmit: () => Promise<void>; 
    handleDelete: () => Promise<void>; 
}


// CORRECCIÓN PRINCIPAL: Usamos 'export const' con el nombre correcto en minúscula.
export const useEmpresaForm = (): UseEmpresaFormResult => {

    const { createEmpresa, updateEmpresa, deleteEmpresa } = useEmpresaApi();

    // CORRECCIÓN DE TIPADO: número_empleados debe ser 0, no un string vacío.
    const initialForm: FormEmpresaData = {
        id_empresa: 0, 
        razon_social: '', 
        rfc: '', 
        fecha_constitucion: '', 
        representante_legal: '', 
        curp: '', 
        domicilio_fiscal: '', 
        telefono: '', 
        correo_contanco: '', 
        actividad_economica: '', 
        capital_social: '', 
        numero_empleados: 0, // Correcto
        banco_principal: '', 
        sitio_web: '', 
        regimen_fiscal: '', 
        nombre_notario: '', 
        acta_constitutiva: '', 
        rfc_empresa: '', 
        identificacion_representante: '', 
        comprobante_domicilio_fiscal: '', 
        poder_notarial: '', 
        logo_corporativo: '', 
    }

    type Action = { type: "handleInputChange", payload: { fieldName: keyof FormEmpresaData, value: string | number | boolean } };

    const formReducer = ( state: FormEmpresaData, action: Action ): FormEmpresaData => {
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

    const handleInputChange = ( fieldName: keyof FormEmpresaData, value: string | number | boolean ) => {
        dispatch({ type: "handleInputChange", payload: { fieldName, value } });
    }

    // CORRECCIÓN DE ROBUSTEZ: Añadir try...catch para manejar errores de la API.
    const handleSubmit = async () => {
        try {
            if ( state.id_empresa === 0 ) {
                await createEmpresa(state);
            } else {
                await updateEmpresa(state);
            }
            // Opcional: Mostrar un toast de éxito aquí
        } catch (error) {
            console.error("Error al guardar la empresa:", error);
            // Mostrar una alerta de error al usuario aquí
            throw error; 
        }
    } 

    // CORRECCIÓN DE ROBUSTEZ: Añadir try...catch para manejar errores de la API.
    const handleDelete = async () => {
        
        // <--- CORRECCIÓN CLAVE: Usar 'id_empresa' (minúsculas) en AMBOS lados ---
        if (!state.id_empresa || state.id_empresa === 0) {
            console.error("Intento de borrado con ID inválido:", state.id_empresa);
            throw new Error("No se puede borrar un registro sin ID válido.");
        }
        // <--- FIN DE LA CORRECCIÓN ---

        try {
            // <--- CORRECCIÓN CLAVE: Usar 'id_empresa' (minúsculas) aquí también ---
            await deleteEmpresa(state.id_empresa); 
            // Opcional: Mostrar un toast de éxito aquí
        } catch (error) {
            console.error("Error al eliminar la empresa:", error);
            // Mostrar una alerta de error al usuario aquí
            throw error;
        }
    }

    return { state, handleInputChange, handleSubmit, handleDelete };
}