import React, { useEffect } from 'react';
import { View, Text, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { LinearGradient } from 'expo-linear-gradient';
import { appTheme } from '../../themes/appTheme';
import { useEmpresaApi } from '../../hooks/useEmpresaApi';
import { EmpresaCard } from '../../components/EmpresaCard';
import { EmpresaResponse } from '../../interfaces/empresaInterfaces';
import { BtnTouch } from '../../components/BtnTouch';

export const HomeEmpresa = () => {

    const { isLoading, loadEmpresa, listEmpresa } = useEmpresaApi();

    const focused = useIsFocused();
    const navigation = useNavigation();

    const create: EmpresaResponse = {
        id_empresa:                        0, 
    
        razon_social:                      '', 
        rfc:                               '', 
        fecha_constitucion:                '', 
        representante_legal:               '', 
        curp:                              '', 
        domicilio_fiscal:                  '', 
        telefono:                          '', 
        correo_contanco:                   '', 
        actividad_economica:               '', 
        capital_social:                    '', 
        
        numero_empleados:                  '', 
        
        banco_principal:                   '', 
        sitio_web:                         '', 
        regimen_fiscal:                    '', 
        nombre_notario:                    '', 
        acta_constitutiva:                 '', 
        rfc_empresa:                       '', 
        identificacion_representante:      '', 
        comprobante_domicilio_fiscal:      '', 
        poder_notarial:                    '', 
        logo_corporativo:                  '',
    }

    useEffect(() => {
        (!isLoading) && loadEmpresa();
    }, [ focused ]); 

    return (

        // se remplaza el View por LinearGradient
        <LinearGradient
            colors={['#A7C7E7', '#E0BBE4']} // Colores del degradado 
            style={ styles.gradientContainer } // Aplica estilo para ocupar toda la pantalla
        >

            <FlatList
                data={ Object.values(listEmpresa) } 
                keyExtractor={ (item) => "#"+item.id_empresa }
                ListHeaderComponent={(
                    <View style={ appTheme.container } >

                        <Text style={[ appTheme.title, { color: 'black' } ]}> Registro de empresa</Text>


                        <BtnTouch
                            titulo='Crear registro'
                            color='#1c436aff'
                            action={ () => navigation.navigate("FormEmpresa",{...create}) }
                        />
                    </View>

                )}
                refreshControl={(
                    <RefreshControl
                        refreshing={isLoading}
                        onRefresh={ loadEmpresa } 
                        colors={[ "pink", "violet", "black" ]}
                        progressBackgroundColor="black"
                        tintColor={"white"}
                    />
                )}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                renderItem={ ({item}) => (
                    <EmpresaCard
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