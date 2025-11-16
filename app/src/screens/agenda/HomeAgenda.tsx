import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '../../components/Button'; 


// Usamos 'any' para simular las props de la tarjeta
const MockEmpresaCard = ({ title, color, date, onPress }: any) => (
    <TouchableOpacity
        style={styles.cardWrapper} // Usamos un wrapper para aplicar margin/flex
        activeOpacity={0.8}
        onPress={onPress}
    >
        {/* 🎯 CAMBIO CLAVE: Aplicamos LinearGradient como fondo de la tarjeta */}
        <LinearGradient
            colors={[color, '#A7C7E7']} // Usa el color del ítem y el color de fondo para el degradado
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardContainer}
        >
            <Text style={styles.cardTitle}>{title}</Text>
        </LinearGradient>
    </TouchableOpacity>
);

// Estructura de datos sin interfaz declarada
const PROTOTYPE_DATA = [
    { key: '1', title: 'Ir al super', color: '#1f717eff', date: '10-10-2025' },
    { key: '2', title: 'Hacer tarea de calculo', color: '#5e306cff', date: '28-10-2025' },
    { key: '3', title: 'Pagar servicios', color: '#783350ff', date: '28-10-2025' },
    
];

const getCurrentDate = () => {
    const options = {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    };
};


export const HomeAgenda = ({ navigation }: any) => {

    const todayString = getCurrentDate();

    // Función para manejar el clic y navegar al detalle (ScreenII)
    const handleCardPress = (item: any) => {
        navigation.navigate('ScreenII', { data: item }); 
    };
    
    // Función para navegar al formulario de nueva agenda (ScreenI)
    const handleAddAgenda = () => {
        navigation.navigate('ScreenI', { data: undefined });
    };

    return (
        <LinearGradient
            colors={['#A7C7E7', '#E0BBE4']}
            style={ styles.gradientContainer }
        >
            <FlatList
                data={PROTOTYPE_DATA}
                keyExtractor={(item: any) => item.key}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                renderItem={ ({item}) => (
                    <MockEmpresaCard
                        title={item.title}
                        color={item.color}
                        date={item.date}
                        onPress={() => handleCardPress(item)}
                    />
                )}
                ListHeaderComponent={() => (
                    <View style={styles.headerContainer}>
                    </View>
                )}
                contentContainerStyle={ styles.listContentContainer }
            />

            {/* Componente Button para agregar nueva agenda */}
            <View style={styles.buttonContainer}>
                <Button 
                    title=" Agregar Nuevo"
                    onPress={handleAddAgenda}
                    color="#214564ff" 
                    width="90%"
                />
            </View>
        </LinearGradient>
    );
};


const styles = StyleSheet.create({
    gradientContainer: {
        flex: 1,
    },
    listContentContainer: {
        paddingHorizontal: 10,
        paddingTop: 10,
        paddingBottom: 100, // Espacio para el botón flotante
    },
    headerContainer: {
        marginBottom: 10,
    },
    headerDate: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
        marginTop: 15,
        fontWeight: '500',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
        textAlign: 'center',
    },
    // 🎯 Nuevo estilo para el TouchableOpacity (para manejar márgenes)
    cardWrapper: {
        flex: 1,
        margin: 5,
        borderRadius: 12,
        overflow: 'hidden', // Importante para que el degradado respete el borde
    },
    // 🎯 Estilo aplicado al LinearGradient
    cardContainer: {
        height: 150,
        padding: 15,
        justifyContent: 'space-between',
        // Sombra se puede aplicar aquí, o dejarla en el wrapper
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 5,
    },
    cardDate: {
        fontSize: 14,
        fontWeight: '600',
        color: 'white',
        marginBottom: 5,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: 'white',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    cardSubtitle: {
        fontSize: 12,
        color: '#f0f0f0',
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 10, 
        paddingHorizontal: 20,
    }
});