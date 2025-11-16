// Copia y pega este código completo en tu archivo useConstruccionApi.tsx

import { useEffect, useState } from "react";
import { construccionApi } from "../api/construccionApi"; 
import { ConstruccionResponse } from "../interfaces/construccionInterfaces"; 
import { FormConstruccionData } from "./useConstruccionForm"; 

// Interfaces necesarias para el hook
interface UseConstruccionApi {
    isLoading: boolean;
    listConstruccion: ConstruccionResponse; 
    loadConstruccion: () => void;
    createConstruccion: (data: FormConstruccionData) => Promise<any>; 
    updateConstruccion: (data: FormConstruccionData) => Promise<any>;
    // --- CORRECCIÓN 1: 'deleteConstruccion' debe esperar un 'number' ---
    deleteConstruccion: (id: number) => Promise<any>;
}
    
// Función auxiliar para construir el cuerpo de datos de forma limpia
const buildDataBody = (data: FormConstruccionData) => ({ ...data }); 

export const useConstruccionApi = (): UseConstruccionApi => {

    const [ isLoading, setIsLoading ] = useState<boolean>(false);
    // Nota: Se ha asumido que quieres que 'EmpresaResponse' en este punto sea 'ConstruccionResponse'
    const [ listConstruccion, setListConstruccion ] = useState<ConstruccionResponse>({} as ConstruccionResponse);
    // Nota: Se ha asumido que la ruta del API cambia a '/construccion'
    const urlApi = "http://10.77.209.173:3000/api/dsm43/construccion"; 

    // *****************************************************************
    // CARGAR CONSTRUCCIONES (GET)
    // *****************************************************************
    const loadConstruccion = async () => {
        setIsLoading(true);
        try {
            const response = await construccionApi.get<ConstruccionResponse>( urlApi );
            setListConstruccion( response.data );
        } catch (error) {
            console.error('Error al cargar construccion:', error);
        }
        setIsLoading(false);
    }

    useEffect(()=> {
        loadConstruccion();
    },[]);


    // *****************************************************************
    // CREAR CONSTRUCCION (POST)
    // *****************************************************************
    const createConstruccion = async ( data: FormConstruccionData ) => {
        try {
            const dataBody = buildDataBody(data);
            const response = await construccionApi.post(urlApi, dataBody);
            
            console.log('✅ CONSTRUCCION CREADA CON ÉXITO (201):', response.data); 
            return response.data;

        } catch (error: any) {
            const validationError = error.response?.data?.message || 'Error desconocido de API.';
            console.error('❌ ERROR AL CREAR CONSTRUCCION (VALIDACIÓN DTO):', validationError);
            throw error; 
        }
    }

    // *****************************************************************
    // ACTUALIZAR CONSTRUCCION (PATCH)
    // *****************************************************************
    const updateConstruccion = async (data: FormConstruccionData) => {
        try {
            const dataBody = buildDataBody(data);
            // --- CORRECCIÓN 2: Usar 'id_construccion' por consistencia ---
            const response = await construccionApi.patch(`${urlApi}/${data.id_construccion}`, dataBody);
            console.log(`✅ Construccion ${data.id_construccion} actualizada.`, response.data);
            return response.data; 

        } catch (error: any) {
            console.error('❌ ERROR AL ACTUALIZAR CONSTRUCCION:', error.response?.data || error);
            throw error;
        }
    };

    // *****************************************************************
    // BORRAR CONSTRUCCION (DELETE) - CORREGIDO
    // *****************************************************************
    // --- CORRECCIÓN 3: La función debe aceptar el 'id' (number) ---
    const deleteConstruccion = async ( id_construccion: number ) => { 
        
        // 🛑 CORRECCIÓN DE SEGURIDAD: Verifica el ID (minúsculas)
        if (!id_construccion || id_construccion === 0) { // <-- CAMBIO AQUÍ
            console.warn("❌ BORRADO ABORTADO: ID de construccion no válido o cero.");
            throw new Error("No se puede borrar un registro sin ID válido."); 
        }

        try {
            // Envía el ID (minúsculas) al backend
            await construccionApi.delete(`${urlApi}/${id_construccion}`); // <-- CAMBIO AQUÍ
            console.log(`✅ Construccion ${id_construccion} eliminada.`); // <-- CAMBIO AQUÍ
        } catch (error: any) {
            console.error('❌ ERROR AL ELIMINAR CONSTRUCCION:', error.response?.data || error);
            throw error;
        }
    }

    return { 
        isLoading, 
        listConstruccion, 
        loadConstruccion, 
        createConstruccion, 
        updateConstruccion, 
        deleteConstruccion 
    };
}