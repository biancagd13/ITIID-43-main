import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons'; 
import { StackScreenProps } from '@react-navigation/stack'; 

// Componente para mostrar cada campo del detalle
const DetailField = ({ label, value }: { label: string, value: string }) => (
    <View style={styles.fieldContainer}>
        <Text style={styles.fieldLabel}>{label}</Text>
        <Text style={styles.fieldValue}>{value}</Text>
    </View>
);

// Usamos 'any' para simplificar la tipificación de navegación
export const ScreenII = ({ route, navigation }: StackScreenProps<any, 'ScreenII'>) => {
    
    // Asumimos que route.params contiene el objeto que pasaste (con la clave 'data' o directamente)
    const registro = route.params?.data || route.params;

    // Mapeo de propiedades que incluye título, fecha (date) y notas (notes/description)
    const detail = {
        title: registro?.title || 'Detalle del Registro',
        status: registro?.status || 'N/A', 
        date: registro?.date || 'Fecha Pendiente',
        time: registro?.time || 'Hora Pendiente',
        notes: registro?.notes || 'No hay notas detalladas para este registro.',
    };
    
    // Función de regreso idéntica a ScreenI
    const handleGoHome = () => {
        navigation.navigate('HomeAgenda');
    };

    // Si no hay datos, muestra un mensaje
    if (!registro) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>No se pudieron cargar los detalles del registro.</Text>
                <TouchableOpacity 
                    style={styles.backButton}
                    onPress={handleGoHome} // Usa la navegación explícita
                >
                    <Ionicons name="arrow-back-circle" size={40} color="#333" />
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <LinearGradient
            colors={['#A7C7E7', '#E0BBE4']} 
            style={ styles.gradientContainer } 
        >
            {/* 🎯 Flecha de Regreso */}
            <TouchableOpacity 
                style={styles.backButton}
                onPress={handleGoHome} // Usa la navegación explícita a HomeAgenda
            >
                <Ionicons name="arrow-back-circle" size={40} color="#333" />
            </TouchableOpacity>

            <ScrollView contentContainerStyle={styles.detailContent}>
                
                {/* 🎯 TÍTULO (Descripción - Ej: Lavar trastes) */}
                <Text style={styles.headerTitle}>{detail.title}</Text>
                
                <View style={styles.card}>
                    
                    <DetailField label="Estado" value={detail.status} />
                    
                    <View style={styles.divider} />

                    {/* 🎯 FECHA */}
                    <DetailField label="Día" value={detail.date} />
                    

                    <View style={styles.notesBox}>
                        {/* 🎯 NOTAS / DESCRIPCIÓN */}
                        <Text style={styles.fieldLabel}>Notas y Detalles:</Text>
                        <Text style={styles.notesText}>{detail.notes}</Text>
                    </View>
                </View>

            </ScrollView>
        </LinearGradient> 
    );
};


const styles = StyleSheet.create({
    gradientContainer: {
        flex: 1, 
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        fontSize: 18,
        color: '#f00',
    },
    // Estilos de la flecha
    backButton: {
        position: 'absolute',
        top: 40, 
        left: 15,
        zIndex: 10,
    },
    detailContent: {
        padding: 20,
        paddingTop: 80, // Espacio para que el scroll inicie debajo de la flecha
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#ecbedfff',
        borderRadius: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 8,
    },
    fieldContainer: {
        marginBottom: 15,
    },
    fieldLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#888',
        marginBottom: 3,
        textTransform: 'uppercase',
    },
    fieldValue: {
        fontSize: 18,
        color: '#333',
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 15,
    },
    notesBox: {
        marginTop: 10,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    notesText: {
        fontSize: 16,
        color: '#555',
        lineHeight: 24,
        marginTop: 5,
    }
});