import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Image, Switch, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { appTheme } from '../../themes/appTheme'; 
import { BtnTouch } from '../../components/BtnTouch'; 
import { useEmpresaForm } from '../../hooks/useEmpresaForm'; 
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../../navigator/ProductoNavigator'; 
import { useImagePicker } from '../../hooks/useImagePicker'; 
import { proTheme } from '../../themes/proTheme'; 


// 1. DEFINICIÓN DE LA INTERFAZ DE ESTADO
export interface EmpresaResponse {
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
    // imagenes
    acta_constitutiva: string;
    rfc_empresa: string;
    identificacion_representante: string;
    comprobante_domicilio_fiscal : string;
    poder_notarial : string;
    logo_corporativo: string;
    // Se añade la firma de índice para permitir el acceso dinámico
    [key: string]: any; 
}

// 2. Definir alias para el tipo de estado para usar dentro del componente
type EmpresaFormState = EmpresaResponse;


interface Props extends StackScreenProps<RootStackParams,"FormEmpresa">{};

export const FormEmpresa = ( { route, navigation }: Props ) => {

    // 3. CORRECCIÓN DE TIPADO DEL HOOK: Usamos EmpresaFormState como tipo de estado
    // NOTA: Se asume que handleSubmit y handleDelete en useEmpresaForm son A S Y N C
    const { state, handleInputChange, handleSubmit, handleDelete } = useEmpresaForm() as {
        state: EmpresaFormState, 
        handleInputChange: (field: keyof EmpresaFormState, value: any) => void,
        handleSubmit: () => Promise<void>, // Corregido para esperar una promesa
        handleDelete: () => Promise<void> // Corregido para esperar una promesa
    };

    const { pickImages, resetImagenes64 } = useImagePicker(); 
    
    // Estado para controlar el input numérico (numero_empleados)
    const [textNumeroEmpleados, setTextNumeroEmpleados] = useState(String(state.numero_empleados || 0)); 
    
    // Lista de campos de texto específicos
    const specificFields: Array<{ name: keyof EmpresaFormState, label: string, keyboardType?: 'default' | 'numeric' | 'email-address' }> = [
        { name: 'razon_social', label: 'Razón Social' },
        { name: 'rfc', label: 'RFC' },
        { name: 'fecha_constitucion', label: 'Fecha de Constitución' },
        { name: 'representante_legal', label: 'Representante Legal' },
        { name: 'curp', label: 'CURP' },
        { name: 'domicilio_fiscal', label: 'Domicilio Fiscal' },
        { name: 'telefono', label: 'Teléfono', keyboardType: 'numeric' },
        { name: 'correo_contanco', label: 'Correo de Contacto', keyboardType: 'email-address' },
        { name: 'actividad_economica', label: 'Actividad Económica' },
        { name: 'capital_social', label: 'Capital Social' },
        { name: 'banco_principal', label: 'Banco Principal' },
        { name: 'sitio_web', label: 'Sitio Web' },
        { name: 'regimen_fiscal', label: 'Régimen Fiscal' },
        { name: 'nombre_notario', label: 'Nombre del Notario' },
    ];

    // Lista de campos de documentos/imágenes
    const documentFields: Array<{ name: keyof EmpresaFormState, label: string }> = [
        { name: 'acta_constitutiva', label: 'Acta Constitutiva' },
        { name: 'rfc_empresa', label: 'RFC Empresa' },
        { name: 'identificacion_representante', label: 'Identificación Representante' },
        { name: 'comprobante_domicilio_fiscal', label: 'Comprobante Domicilio Fiscal' },
        { name: 'poder_notarial', label: 'Poder Notarial' },
        { name: 'logo_corporativo', label: 'Logo Corporativo' },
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
        const empresa = route.params as EmpresaResponse; // Casteo seguro
        if (empresa && empresa.id_empresa) { // Se usa id_empresa para verificar si es edición
            
            // Carga el ID de la empresa
            handleInputChange("id_empresa", empresa.id_empresa);

            // Carga de campos de documentos/imágenes
            documentFields.forEach(({ name }) => {
                handleInputChange(name, empresa[name]);
            });
            
            // Carga de campos específicos (14 strings)
            specificFields.forEach(({ name }) => {
                handleInputChange(name, empresa[name]);
            });

            // Carga del campo numérico
            handleInputChange("numero_empleados", empresa.numero_empleados);
            
            setTextNumeroEmpleados(String(empresa.numero_empleados));

        }
    },[route.params]); // Se añade route.params como dependencia

    // Se mantiene el useEffect para sincronizar el input de texto con el estado del hook
    useEffect(() => {
        setTextNumeroEmpleados(String(state.numero_empleados));
    }, [state.numero_empleados]);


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
                <Text style={[ appTheme.title, { color: 'black' } ]}>Formulario de Datos Empresariales</Text>

                { 
                    ( state.id_empresa !== 0 ) && ( // Usamos id_empresa en el estado
                    <BtnTouch
                        titulo='Borrar registro'
                        color='#b30997ff'
                        action={ async () => { // <--- CORRECCIÓN CLAVE: AGREGAR 'async' y 'await'
                            await handleDelete();
                            navigation.popToTop();
                        }}
                    />
                )}


                <View style={{width: '90%', justifyContent: 'center', alignItems: 'center'}}>

                    {/* --- INICIO: 14 CAMPOS ESPECÍFICOS (STRING) --- */}
                    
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
                    {/* --- FIN: 14 CAMPOS ESPECÍFICOS (STRING) --- */}
                    
                    
                    {/* --- INICIO: CAMPO NUMÉRICO (numero_empleados) --- */}
                    <Text style={[proTheme.sectionTitle, {color: 'black', marginTop: 20}]}>
                        Número de Empleados</Text>
                    <TextInput
                        style={ appTheme.textInput }
                        placeholder='Número de Empleados'
                        placeholderTextColor='gray'
                        keyboardType='numeric'
                        value={ textNumeroEmpleados }
                        onChangeText={ (value) => {
                            setTextNumeroEmpleados(value);
                            const cleanedValue = value.replace(/[^\d]/g, ''); 
                            handleInputChange("numero_empleados", parseInt(cleanedValue) || 0);
                        }}
                    />
                    {/* --- FIN: CAMPO NUMÉRICO --- */}


                    <Text style={[proTheme.sectionTitle, {color: 'black', marginTop: 30}]}>
                        Agregar Documentos (6 archivos)</Text>

                    {/*  BOTÓN PARA SELECCIÓN MÚLTIPLE  */}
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
                        titulo={ (state.id_empresa !== 0) ? "Actualizar Registro" : "Crear Registro" }
                        color='#453d92ff'
                        action={ async () => { // <--- CORRECCIÓN CLAVE: AGREGAR 'async' y 'await'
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