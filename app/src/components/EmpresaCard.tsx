import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from 'expo-linear-gradient';
import { EmpresaResponse } from "../interfaces/empresaInterfaces";

interface Props {
    producto: EmpresaResponse;
}

export const EmpresaCard = ( { producto : empresa }: Props ) => {

    const navigation = useNavigation();

    return (
        <TouchableOpacity
            style={{ marginHorizontal: 10, marginBottom: 25 }} 
            onPress={ () => navigation.navigate("FormEmpresa",{...empresa}) }
        >

            <LinearGradient
                colors={['#347cc5ff', '#E0BBE4']} 
                style={ style.cardContainer } 
                  
            >

                
                <Text style={ style.title }>
                    { `Razón Social: \n${empresa.razon_social}\n` }
                </Text>

                <Text style={ style.title }>
                    { `RFC: \n${empresa.rfc}\n` }
                </Text>

                <Text style={ style.title }>
                    { `Fecha de Constitución: \n${empresa.fecha_constitucion}\n` }
                </Text>

                <Text style={ style.title }>
                    { `Representante Legal: \n${empresa.representante_legal}\n` }
                </Text>

                <Text style={ style.title }>
                    { `CURP: \n${empresa.curp}\n` }
                </Text>

                <Text style={ style.title }>
                    { `Domicilio Fiscal: \n${empresa.domicilio_fiscal}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Teléfono: \n${empresa.telefono}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Correo de Contacto: \n${empresa.correo_contanco}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Actividad Económica: \n${empresa.actividad_economica}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Capital Social: \n${empresa.capital_social}\n` }
                </Text>
                
                <Text style={ style.content }>
                    { `Número de Empleados: \n${empresa.numero_empleados}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Banco Principal: \n${empresa.banco_principal}\n` }
                </Text>
                
                <Text style={ style.content }>
                    { `Sitio Web: \n${empresa.sitio_web}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Régimen Fiscal: \n${empresa.regimen_fiscal}\n` }
                </Text>
                
                <Text style={ style.content }>
                    { `Nombre del Notario: \n${empresa.nombre_notario}\n` }
                </Text>

                {/* Las imágenes deben mapearse a los campos de archivo (logo, acta, etc.) */}

                <Text style={ style.content }>Logo Corporativo:</Text>
                <Image
                    style={ style.avatar }
                    source={{ uri: `data:image/jpeg;base64,${empresa.logo_corporativo}` }}
                />

                <Text style={ style.content }>Acta Constitutiva:</Text>
                <Image
                    style={ style.avatar }
                    source={{ uri: `data:image/jpeg;base64,${empresa.acta_constitutiva}` }}
                />

                <Text style={ style.content }>RFC Empresa:</Text>
                <Image
                    style={ style.avatar }
                    source={{ uri: `data:image/jpeg;base64,${empresa.rfc_empresa}` }}
                />


            </LinearGradient>

        </TouchableOpacity>
    );
}

const style = StyleSheet.create({
    avatar: {
        top: -10,
        right:-10,
        height: 100,
        width: 100,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: "white",
        position: "absolute"
    },
    cardContainer: {
        height: 400,
        width: 180,
        borderRadius: 20,
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
        alignContent: "center",
        marginHorizontal: -3,
        marginTop: 20,

    },
    title:{
        marginTop: 5,
        color: "black",
        fontSize: 8,
        fontWeight: "bold",
        textAlign: "center"
    },
    content:{
        marginTop: 4,
        color: "black",
        fontSize: 7,
        textAlign: "center"
    },
});