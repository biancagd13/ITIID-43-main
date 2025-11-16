import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Image, Switch, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { appTheme } from '../../themes/appTheme';
import { BtnTouch } from '../../components/BtnTouch';
// CAMBIO: Importar el hook de Construccion
import { useConstruccionForm } from '../../hooks/useConstruccionForm';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../../navigator/ConstruccionNavigator';
import { useImagePicker } from '../../hooks/useImagePicker';
import { proTheme } from '../../themes/proTheme';
//import * as bcrypt from "bcrypt";
import bcrypt from "bcryptjs";

// Asunción: Deberías importar bcrypt o una librería de hashing aquí.
// Ejemplo: import * as bcrypt from 'bcryptjs';

// **FUNCIÓN PLACEHOLDER DE HASHING (REEMPLAZAR POR IMPLEMENTACIÓN REAL DE BCRYPT/CRYPTO)**
// Simula una operación asíncrona de hashing.
const simulateHash = async (value: string) => {
    // Aquí iría la lógica real de hashing, por ejemplo:
    //const saltOrRounds = 10;
    //const hash = await bcrypt.hash(value, saltOrRounds);
    //return hash;
    //return `HASHED_${value}_${new Date().getTime()}`; // Implementación simulada
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync("B4c0/\/", salt);
    return hash;
};


// 1. DEFINICIÓN DE LA INTERFAZ DE ESTADO (ConstruccionResponse)
export interface ConstruccionResponse {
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
    firma_solicitante: string; // Este campo recibirá el hash
    firma_director_obra: string; // Este campo recibirá el hash
    fecha_aprobacion: string;
    // documentos/imágenes
    plano_terreno: string;
    croquis_construccion: string;
    foto_pedido: string;
    ine_propietario: string;
    comporobante_domicilio: string;
    foto_avance_obra: string;
    // Se añade la firma de índice para permitir el acceso dinámico
    [key: string]: any;
}

// 2. Definir alias para el tipo de estado para usar dentro del componente
type ConstruccionFormState = ConstruccionResponse;


// CAMBIO: Usar ConstruccionResponse en la ruta
interface Props extends StackScreenProps<RootStackParams,"FormConstruccion">{};

// CAMBIO: Nombre del componente
export const FormConstruccion = ( { route, navigation }: Props ) => {

    // 3. CORRECCIÓN DE TIPADO DEL HOOK: Usamos ConstruccionFormState como tipo de estado
    // CAMBIO: useEmpresaForm -> useConstruccionForm
    const { state, handleInputChange, handleSubmit, handleDelete } = useConstruccionForm() as {
        state: ConstruccionFormState,
        handleInputChange: (field: keyof ConstruccionFormState, value: any) => void,
        handleSubmit: () => Promise<void>,
        handleDelete: () => Promise<void>
    };

    const { pickImages, resetImagenes64 } = useImagePicker();

    // Estado para controlar los inputs numéricos
    const [textNumeroNiveles, setTextNumeroNiveles] = useState(String(state.numero_niveles || 0));
    const [textCedulaProfesional, setTextCedulaProfesional] = useState(String(state.numero_cedula_profesional || 0));
    const [textAvaluoTerreno, setTextAvaluoTerreno] = useState(String(state.avaluo_terreno || 0));
    
    // **NUEVO ESTADO PARA MANEJAR TEMPORALMENTE LA ENTRADA DE TEXTO DE LAS FIRMAS**
    // El estado del hook (`state.firma_solicitante` y `state.firma_director_obra`) contendrá el hash.
    const [textFirmaSolicitante, setTextFirmaSolicitante] = useState('');
    const [textFirmaDirector, setTextFirmaDirector] = useState('');


    // Lista de campos de texto específicos (la mayoría) - SE MODIFICAN LAS FIRMAS AQUÍ
    const specificFields: Array<{ name: keyof ConstruccionFormState, label: string, keyboardType?: 'default' | 'numeric' | 'email-address' }> = [
        { name: 'nombre_propietario', label: 'Nombre del Propietario' },
        { name: 'curp', label: 'CURP' },
        { name: 'rfc', label: 'RFC' },
        { name: 'direccion_pedido', label: 'Dirección del Pedido' },
        { name: 'uso_sueldo', label: 'Uso de Suelo' },
        { name: 'superficie_terreno', label: 'Superficie del Terreno' },
        { name: 'superficie_construir', label: 'Superficie a Construir' },
        { name: 'tiempo_obra', label: 'Tiempo Estimado de Obra' },
        { name: 'arquitecto_responsable', label: 'Arquitecto Responsable' },
        { name: 'telefono_arquitecto', label: 'Teléfono del Arquitecto', keyboardType: 'numeric' },
        { name: 'correo', label: 'Correo Electrónico', keyboardType: 'email-address' },
        { name: 'plano_aprobado', label: 'Plano Aprobado (Sí/No)' },
        { name: 'permiso_ambiental', label: 'Permiso Ambiental (Sí/No)' },
        { name: 'valor_construccion', label: 'Valor de la Construcción' },
        // **ELIMINADAS LAS FIRMAS DE ESTA LISTA** para manejarlas por separado con la lógica de hashing
        { name: 'fecha_aprobacion', label: 'Fecha de Aprobación' },
    ];

    // Lista de campos de documentos/imágenes (6 en total)
    const documentFields: Array<{ name: keyof ConstruccionFormState, label: string }> = [
        { name: 'plano_terreno', label: 'Plano del Terreno' },
        { name: 'croquis_construccion', label: 'Croquis de Construcción' },
        { name: 'foto_pedido', label: 'Foto del Pedido' },
        { name: 'ine_propietario', label: 'INE del Propietario' },
        { name: 'comporobante_domicilio', label: 'Comprobante Domicilio' },
        { name: 'foto_avance_obra', label: 'Foto Avance de Obra' },
    ];


    const handleMultiImageSelection = async () => {

        const base64List = (await pickImages()) || [];

        // Usar los nombres de los nuevos campos de documentos
        const imageFieldNames = documentFields.map(f => f.name);
        const maxImages = imageFieldNames.length; // 6

        const assignedValues = [
            ...base64List.slice(0, maxImages),
            ...Array(maxImages - base64List.length).fill('')
        ];


        imageFieldNames.forEach((fieldName, index) => {
            handleInputChange(fieldName, assignedValues[index]);
        });

        resetImagenes64();
    };


    useEffect(() => {
        // CAMBIO: Castear a ConstruccionResponse
        const construccion = route.params as ConstruccionResponse;

        // CAMBIO: Usar id_construccion para verificar si es edición
        if (construccion && construccion.id_construccion) {

            // Carga el ID de la construcción
            handleInputChange("id_construccion", construccion.id_construccion);

            // Carga de campos de documentos/imágenes
            documentFields.forEach(({ name }) => {
                handleInputChange(name, construccion[name]);
            });

            // Carga de campos específicos (string)
            specificFields.forEach(({ name }) => {
                handleInputChange(name, construccion[name]);
            });

            // Carga de campos numéricos
            handleInputChange("numero_niveles", construccion.numero_niveles);
            handleInputChange("numero_cedula_profesional", construccion.numero_cedula_profesional);
            handleInputChange("avaluo_terreno", construccion.avaluo_terreno);

            // Carga de campos de firma (se carga el hash existente)
            handleInputChange("firma_solicitante", construccion.firma_solicitante);
            handleInputChange("firma_director_obra", construccion.firma_director_obra);
            // NOTA: No actualizamos los estados de texto de la firma, ya que no queremos mostrar el hash.

            // Actualizar estados de texto para inputs numéricos
            setTextNumeroNiveles(String(construccion.numero_niveles));
            setTextCedulaProfesional(String(construccion.numero_cedula_profesional));
            setTextAvaluoTerreno(String(construccion.avaluo_terreno));

        }
    },[route.params]); // Se añade route.params como dependencia

    // Se mantiene el useEffects para sincronizar los inputs de texto con el estado del hook
    useEffect(() => {
        setTextNumeroNiveles(String(state.numero_niveles));
    }, [state.numero_niveles]);

    useEffect(() => {
        setTextCedulaProfesional(String(state.numero_cedula_profesional));
    }, [state.numero_cedula_profesional]);

    useEffect(() => {
        setTextAvaluoTerreno(String(state.avaluo_terreno));
    }, [state.avaluo_terreno]);


    return (

        <LinearGradient
            colors={['#A7C7E7', '#E0BBE4']}
            style={formStyles.gradientContainer}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            <ScrollView
                style={{ flex: 1, margin: 10 }}
                contentContainerStyle={{ alignItems: 'center', paddingBottom: 50 }}
                keyboardShouldPersistTaps='handled'
            >
                {/* CAMBIO: Título del formulario */}
                <Text style={[ appTheme.title, { color: 'black' } ]}>Formulario de Registro de Construcción</Text>

                {
                    // CAMBIO: Usamos id_construccion en el estado
                    ( state.id_construccion !== 0 ) && (
                    <BtnTouch
                        titulo='Borrar registro'
                        color='#b30997ff'
                        action={ async () => {
                            await handleDelete();
                            navigation.popToTop();
                        }}
                    />
                )}


                <View style={{width: '90%', justifyContent: 'center', alignItems: 'center'}}>

                    {/* --- INICIO: CAMPOS ESPECÍFICOS (STRING) --- */}
                    {
                        specificFields.map(({ name, label, keyboardType }) => (
                            <React.Fragment key={name}>
                                <Text style={[proTheme.label, { color: 'black' }]}>
                                    {label}
                                </Text>
                                <TextInput
                                    style={appTheme.textInput}
                                    placeholder={label}
                                    placeholderTextColor='gray'
                                    keyboardType={keyboardType || 'default'}
                                    value={state[name] as string}
                                    onChangeText={(value) => handleInputChange(name, value)}
                                />
                            </React.Fragment>
                        ))
                    }
                    {/* --- FIN: CAMPOS ESPECÍFICOS (STRING) --- */}

                    <Text style={[proTheme.sectionTitle, {color: 'black', marginTop: 20}]}>
                        Firma Solicitante</Text>
                    {/* --- INICIO: CAMPO FIRMA SOLICITANTE (HASHING) --- */}
                    <TextInput
                        style={ appTheme.textInput }
                        placeholder='Firma'
                        placeholderTextColor='gray'
                        // Se usa 'default' en lugar de 'numeric' para firmas
                        keyboardType='default'
                        value={ textFirmaSolicitante } // Usamos el estado local para el input
                        onChangeText={ async (value) => {
                            setTextFirmaSolicitante(value);
                            // Simular el hashing
                            const hash = await simulateHash( value );
                            handleInputChange("firma_solicitante", hash); // Guardar el hash en el estado del hook
                            console.log(state.firma_director_obra);
                        }}
                    />
                    {/* --- FIN: CAMPO FIRMA SOLICITANTE (HASHING) --- */}

                    <Text style={[proTheme.sectionTitle, {color: 'black', marginTop: 20}]}>
                        Firma Director de Obra</Text>
                    {/* --- INICIO: CAMPO FIRMA DIRECTOR DE OBRA (HASHING) --- */}
                    <TextInput
                        style={ appTheme.textInput }
                        placeholder='Firma'
                        placeholderTextColor='gray'
                        // Se usa 'default' en lugar de 'numeric' para firmas
                        keyboardType='default'
                        value={ textFirmaDirector } // Usamos el estado local para el input
                        onChangeText={ async (value) => {
                            setTextFirmaDirector(value);
                            // Simular el hashing
                            const hash = await simulateHash( value );
                            handleInputChange("firma_director_obra", hash); // Guardar el hash en el estado del hook
                        }}
                    />
                    {/* --- FIN: CAMPO FIRMA DIRECTOR DE OBRA (HASHING) --- */}

                    {/* --- INICIO: CAMPOS NUMÉRICOS (numero_niveles) --- */}
                    <Text style={[proTheme.sectionTitle, {color: 'black', marginTop: 20}]}>
                        Número de Niveles</Text>
                    <TextInput
                        style={ appTheme.textInput }
                        placeholder='Número de Niveles'
                        placeholderTextColor='gray'
                        keyboardType='numeric'
                        value={ textNumeroNiveles }
                        onChangeText={ (value) => {
                            setTextNumeroNiveles(value);
                            const cleanedValue = value.replace(/[^\d]/g, '');
                            handleInputChange("numero_niveles", parseInt(cleanedValue) || 0);
                        }}
                    />

                    {/* --- INICIO: CAMPO NUMÉRICO (numero_cedula_profesional) --- */}
                    <Text style={[proTheme.sectionTitle, {color: 'black', marginTop: 20}]}>
                        Número de Cédula Profesional</Text>
                    <TextInput
                        style={ appTheme.textInput }
                        placeholder='Número de Cédula Profesional'
                        placeholderTextColor='gray'
                        keyboardType='numeric'
                        value={ textCedulaProfesional }
                        onChangeText={ (value) => {
                            setTextCedulaProfesional(value);
                            const cleanedValue = value.replace(/[^\d]/g, '');
                            handleInputChange("numero_cedula_profesional", parseInt(cleanedValue) || 0);
                        }}
                    />

                    {/* --- INICIO: CAMPO NUMÉRICO (avaluo_terreno) --- */}
                    <Text style={[proTheme.sectionTitle, {color: 'black', marginTop: 20}]}>
                        Avalúo del Terreno</Text>
                    <TextInput
                        style={ appTheme.textInput }
                        placeholder='Avalúo del Terreno'
                        placeholderTextColor='gray'
                        keyboardType='numeric'
                        value={ textAvaluoTerreno }
                        onChangeText={ (value) => {
                            setTextAvaluoTerreno(value);
                            const cleanedValue = value.replace(/[^\d]/g, '');
                            handleInputChange("avaluo_terreno", parseInt(cleanedValue) || 0);
                        }}
                    />
                    {/* --- FIN: CAMPOS NUMÉRICOS --- */}


                    <Text style={[proTheme.sectionTitle, {color: 'black', marginTop: 30}]}>
                        Agregar Documentos (6 archivos)</Text>

                    {/* BOTÓN PARA SELECCIÓN MÚLTIPLE  */}
                    <BtnTouch
                        titulo='Seleccionar'
                        color='#6b61c9ff'
                        action={handleMultiImageSelection}
                    />

                    {/* --- VISTAS PREVIAS DE LOS 6 DOCUMENTOS/IMÁGENES --- */}
                    {
                        documentFields.map(({ name, label }) => {
                            const imageBase64 = state[name];
                            return (
                                <React.Fragment key={name}>
                                    <Text style={[proTheme.label, {color: 'black', marginTop: 15}]}>
                                        {label}
                                    </Text>
                                    { ( imageBase64 ) && (
                                        <Image
                                            style={proTheme.imagePreview}
                                            source={{ uri: `data:image/jpeg;base64,${imageBase64}` }}
                                        />
                                    )}
                                </React.Fragment>
                            )
                        })
                    }


                    <BtnTouch
                        // CAMBIO: Usamos id_construccion en el estado
                        titulo={ (state.id_construccion !== 0) ? "Actualizar Registro" : "Crear Registro" }
                        color='#453d92ff'
                        action={ async () => {
                            await handleSubmit();
                            navigation.popToTop();
                        }}
                    />

                    <BtnTouch
                        titulo='Regresar'
                        color='#c95bb7ff'
                        action={ () => navigation.popToTop() }
                    />
                </View>
            </ScrollView>
        </LinearGradient>
    )
}


const formStyles = StyleSheet.create({
    gradientContainer: {
        flex: 1,
    },
});