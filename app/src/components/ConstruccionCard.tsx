import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from 'expo-linear-gradient';
// CAMBIO: Importar ConstruccionResponse
import { ConstruccionResponse } from "../interfaces/construccionInterfaces";

interface Props {
    // CAMBIO: Usar el nombre de prop 'construccion'
    producto: ConstruccionResponse;
}

// CAMBIO: Nombre del componente y desestructuración
export const ConstruccionCard = ( { producto : construccion }: Props ) => {

    const navigation = useNavigation();

    return (
        <TouchableOpacity
            style={{ marginHorizontal: 10, marginBottom: 25 }} 
            // CAMBIO: Navegar a "FormConstruccion" con los datos de construcción
            onPress={ () => navigation.navigate("FormConstruccion",{...construccion}) }
        >

            <LinearGradient
                colors={['#347cc5ff', '#E0BBE4']} 
                style={ style.cardContainer } 
            >

                
                {/* CAMBIOS DE CAMPOS DE EMPRESA A CONSTRUCCIÓN */}
                <Text style={ style.title }>
                    { `Propietario: \n${construccion.nombre_propietario}\n` }
                </Text>

                <Text style={ style.title }>
                    { `CURP: \n${construccion.curp}\n` }
                </Text>

                <Text style={ style.title }>
                    { `RFC: \n${construccion.rfc}\n` }
                </Text>

                <Text style={ style.title }>
                    { `Dirección Pedido: \n${construccion.direccion_pedido}\n` }
                </Text>

                <Text style={ style.title }>
                    { `Uso de Suelo: \n${construccion.uso_sueldo}\n` }
                </Text>

                <Text style={ style.title }>
                    { `Sup. Terreno: \n${construccion.superficie_terreno}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Sup. a Construir: \n${construccion.superficie_construir}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Tiempo de Obra: \n${construccion.tiempo_obra}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Niveles: \n${construccion.numero_niveles}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Arquitecto Resp.: \n${construccion.arquitecto_responsable}\n` }
                </Text>
                
                <Text style={ style.content }>
                    { `Cédula Prof.: \n${construccion.numero_cedula_profesional}\n` }
                </Text>

                <Text style={ style.content }>
                    { `Teléfono Arq.: \n${construccion.telefono_arquitecto}\n` }
                </Text>
                
                <Text style={ style.content }>
                    { `Correo: \n${construccion.correo}\n` }
                </Text>
                
                <Text style={ style.content }>
                    { `Avalúo Terreno: \n${construccion.avaluo_terreno}\n` }
                </Text>
                
                {/* Visualización de archivos (Imágenes/Base64) */}
                
                {/* CAMBIO: ine_propietario */}
                <Text style={ style.content }>INE Propietario:</Text>
                <Image
                    style={ style.avatar }
                    source={{ uri: `data:image/jpeg;base64,${construccion.ine_propietario}` }}
                />

                {/* CAMBIO: plano_terreno */}
                <Text style={ style.content }>Plano Terreno:</Text>
                <Image
                    style={ style.avatar }
                    source={{ uri: `data:image/jpeg;base64,${construccion.plano_terreno}` }}
                />

                {/* CAMBIO: croquis_construccion */}
                <Text style={ style.content }>Croquis:</Text>
                <Image
                    style={ style.avatar }
                    source={{ uri: `data:image/jpeg;base64,${construccion.croquis_construccion}` }}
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