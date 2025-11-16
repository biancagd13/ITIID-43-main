import React from 'react';
import { createStackNavigator } from "@react-navigation/stack";
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Importaciones de tus componentes
import { HomeAgenda } from '../screens/agenda/HomeAgenda';
import { ScreenI } from '../screens/agenda/ScreenI';
import { ScreenII } from '../screens/agenda/ScreenII';


export const AgendaNavigator = () => {

    const Stack = createStackNavigator<any>();

    return (
        <Stack.Navigator
            initialRouteName="HomeAgenda"
            screenOptions={{
                headerMode: "float",
                headerShown: true, // ⬅️ Se mantiene visible por defecto (HomeAgenda)
                headerTintColor: '#333',
                headerStyle: { backgroundColor: '#A7C7E7' }, 
            }}
        >
            {/* 1. Pantalla HomeAgenda (Lista) */}
            {/* Muestra el encabezado nativo para el botón de agregar */}
            <Stack.Screen
                name="HomeAgenda"
                component={HomeAgenda}
                options={{
                    title: 'Mi Agenda',
                    headerShown: false,
                }}
            />

            {/* 2. Pantalla ScreenI (Formulario) */}
            {/* 🛑 Deshabilitamos el encabezado para usar la flecha de regreso personalizada */}
            <Stack.Screen
                name="ScreenI"
                component={ScreenI}
                options={{ 
                    title: 'Nuevo Registro',
                    headerShown: false, 
                }}
            />

            {/* 3. Pantalla ScreenII (Detalle) */}
            {/* 🛑 Deshabilitamos el encabezado para usar la flecha de regreso personalizada */}
            <Stack.Screen
                name="ScreenII"
                component={ScreenII}
                options={{ 
                    title: 'Detalle de Agenda',
                    headerShown: false,
                }}
            />
        </Stack.Navigator>
    );
}