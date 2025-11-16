// Copia y pega este código completo en tu archivo useEmpresaApi.tsx

import { useEffect, useState } from "react";
import { empresaApi } from "../api/empresaApi"; 
import { EmpresaResponse } from "../interfaces/empresaInterfaces"; 
import { FormEmpresaData } from "./useEmpresaForm"; 

// Interfaces necesarias para el hook
interface UseEmpresaApi {
    isLoading: boolean;
    listEmpresa: EmpresaResponse; 
    loadEmpresa: () => void;
    createEmpresa: (data: FormEmpresaData) => Promise<any>; 
    updateEmpresa: (data: FormEmpresaData) => Promise<any>;
    // --- CORRECCIÓN 1: 'deleteEmpresa' debe esperar un 'number' ---
    deleteEmpresa: (id: number) => Promise<any>;
}
    
// Función auxiliar para construir el cuerpo de datos de forma limpia
const buildDataBody = (data: FormEmpresaData) => ({ ...data }); 

export const useEmpresaApi = (): UseEmpresaApi => {

    const [ isLoading, setIsLoading ] = useState<boolean>(false);
    const [ listEmpresa, setListEMpresa ] = useState<EmpresaResponse>({} as EmpresaResponse);
    const urlApi = "http://10.77.209.173:3000/api/dsm43/empresa"; 

    // *****************************************************************
    // CARGAR EMPRESAS (GET)
    // *****************************************************************
    const loadEmpresa = async () => {
        setIsLoading(true);
        try {
            const response = await empresaApi.get<EmpresaResponse>( urlApi );
            setListEMpresa( response.data );
        } catch (error) {
            console.error('Error al cargar empresa:', error);
        }
        setIsLoading(false);
    }

    useEffect(()=> {
        loadEmpresa();
    },[]);


    // *****************************************************************
    // CREAR EMPRESA (POST)
    // *****************************************************************
    const createEmpresa = async ( data: FormEmpresaData ) => {
        try {
            const dataBody = buildDataBody(data);
            const response = await empresaApi.post(urlApi, dataBody);
            
            console.log('✅ EMPRESA CREADA CON ÉXITO (201):', response.data); 
            return response.data;

        } catch (error: any) {
            const validationError = error.response?.data?.message || 'Error desconocido de API.';
            console.error('❌ ERROR AL CREAR EMPRESA (VALIDACIÓN DTO):', validationError);
            throw error; 
        }
    }

    // *****************************************************************
    // ACTUALIZAR EMPRESA (PATCH)
    // *****************************************************************
    const updateEmpresa = async (data: FormEmpresaData) => {
        try {
            const dataBody = buildDataBody(data);
            // --- CORRECCIÓN 2: Usar 'id_empresa' (minúsculas) por consistencia ---
            const response = await empresaApi.patch(`${urlApi}/${data.id_empresa}`, dataBody);
            console.log(`✅ Empresa ${data.id_empresa} actualizada.`, response.data);
            return response.data; 

        } catch (error: any) {
            console.error('❌ ERROR AL ACTUALIZAR EMPRESA:', error.response?.data || error);
            throw error;
        }
    };

    // *****************************************************************
    // BORRAR EMPRESA (DELETE) - CORREGIDO
    // *****************************************************************
    // --- CORRECCIÓN 3: La función debe aceptar el 'id' (number) ---
    const deleteEmpresa = async ( id_empresa: number ) => { 
        
        // 🛑 CORRECCIÓN DE SEGURIDAD: Verifica el ID (minúsculas)
        if (!id_empresa || id_empresa === 0) { // <-- CAMBIO AQUÍ
            console.warn("❌ BORRADO ABORTADO: ID de empresa no válido o cero.");
            throw new Error("No se puede borrar un registro sin ID válido."); 
        }

        try {
            // Envía el ID (minúsculas) al backend
            await empresaApi.delete(`${urlApi}/${id_empresa}`); // <-- CAMBIO AQUÍ
            console.log(`✅ Empresa ${id_empresa} eliminada.`); // <-- CAMBIO AQUÍ
        } catch (error: any) {
            console.error('❌ ERROR AL ELIMINAR EMPRESA:', error.response?.data || error);
            throw error;
        }
    }

    return { 
        isLoading, 
        listEmpresa, 
        loadEmpresa, 
        createEmpresa, 
        updateEmpresa, 
        deleteEmpresa 
    };
}