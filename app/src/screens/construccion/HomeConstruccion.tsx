import React, { useEffect } from 'react';
import { View, Text, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { LinearGradient } from 'expo-linear-gradient';
import { appTheme } from '../../themes/appTheme';
// CAMBIO: Importar el hook de Construccion
import { useConstruccionApi } from '../../hooks/useConstruccionApi';
// CAMBIO: Importar la Card de Construccion
import { ConstruccionCard } from '../../components/ConstruccionCard';
// CAMBIO: Importar la interfaz de Construccion
import { ConstruccionResponse } from '../../interfaces/construccionInterfaces';
import { BtnTouch } from '../../components/BtnTouch';

// CAMBIO: Nombre del componente
export const HomeConstruccion = () => {

    // CAMBIO: Desestructurar del hook de Construccion
    const { isLoading, loadConstruccion, listConstruccion } = useConstruccionApi();

    const focused = useIsFocused();
    const navigation = useNavigation();

    // CAMBIO: Objeto inicial 'create' con los campos de Construccion
    const create: ConstruccionResponse = {
        id_construccion: 0, 
        
        nombre_propietario:                '',
        curp:                              '',
        rfc:                               '',
        direccion_pedido:                  '',
        uso_sueldo:                        '',
        superficie_terreno:                '',
        superficie_construir:              '',
        tiempo_obra:                       '',
        numero_niveles:                    0, // Cambiado a 0 (number)
        arquitecto_responsable:            '',
        numero_cedula_profesional:         0, // Cambiado a 0 (number)
        telefono_arquitecto:               '',
        correo:                            '',
        plano_aprobado:                    '',
        permiso_ambiental:                 '',
        avaluo_terreno:                    0, // Cambiado a 0 (number)
        valor_construccion:                '',
        firma_solicitante:                 '',
        firma_director_obra:               '',
        fecha_aprobacion:                  '',
        plano_terreno:                     '',
        croquis_construccion:              '',
        foto_pedido:                       '',
        ine_propietario:                   '',
        comporobante_domicilio:            '',
        foto_avance_obra:                  '',
    }

    useEffect(() => {
        // CAMBIO: Llamar a loadConstruccion
        (!isLoading) && loadConstruccion();
    }, [ focused ]); 

    return (

        // se remplaza el View por LinearGradient
        <LinearGradient
            colors={['#A7C7E7', '#E0BBE4']} // Colores del degradado 
            style={ styles.gradientContainer } // Aplica estilo para ocupar toda la pantalla
        >

            <FlatList
                // CAMBIO: Usar listConstruccion
                data={ Object.values(listConstruccion) } 
                // CAMBIO: keyExtractor usa id_construccion
                keyExtractor={ (item) => "#"+item.id_construccion }
                ListHeaderComponent={(
                    <View style={ appTheme.container } >

                        {/* CAMBIO: Texto en el título */}
                        <Text style={[ appTheme.title, { color: 'black' } ]}> Registro de Construcción</Text>


                        <BtnTouch
                            titulo='Crear registro'
                            color='#1c436aff'
                            // CAMBIO: Navegar a FormConstruccion
                            action={ () => navigation.navigate("FormConstruccion",{...create}) }
                        />
                    </View>

                )}
                refreshControl={(
                    <RefreshControl
                        refreshing={isLoading}
                        // CAMBIO: onRefresh llama a loadConstruccion
                        onRefresh={ loadConstruccion } 
                        colors={[ "pink", "violet", "black" ]}
                        progressBackgroundColor="black"
                        tintColor={"white"}
                    />
                )}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                renderItem={ ({item}) => (
                    <ConstruccionCard
                        producto={ item }
                    />
                )}

                contentContainerStyle={ styles.listContentContainer }
            />
        </LinearGradient> 
    )
}

const styles = StyleSheet.create({
    gradientContainer: {
        flex: 1, 
    },
    listContentContainer: {
        paddingHorizontal: 5,
        paddingBottom: 20, 
    },
});