import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button'; 

export const ScreenI = ({ navigation }: any) => { 

    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [notes, setNotes] = useState('');

    const handleSave = () => {
        // 1. Simular la estructura de los datos que se van a guardar
        const newRegistro = { 
            id: Date.now().toString(), 
            title: title || "Tarea sin título", 
            date: date || "Fecha no especificada",
            time: "10:00 AM", // dato mock
            location: "Pendiente", // dato mock
            notes: notes || "Sin notas adicionales.", 
            status: "Creado", // dato mock
        };
        
        // 2. Navegar a ScreenII con los datos (y de esta manera, HomeAgenda queda abajo en la pila)
        if (navigation) {
            // CAMBIO 1: Navegar a ScreenII al guardar
            navigation.navigate('ScreenII', { data: newRegistro });
        }
    };
    
    // Función de regreso separada, utilizada por la flecha
    const handleGoHome = () => {
        // CAMBIO 2: Navegar explícitamente a HomeAgenda
        navigation.navigate('HomeAgenda');
    };

    return (
        <LinearGradient
            colors={['#A7C7E7', '#E0BBE4']} 
            style={ styles.gradientContainer } 
        >
            <KeyboardAvoidingView 
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
            >
                {/* 🎯 Flecha de Regreso */}
                <TouchableOpacity 
                    style={styles.backButton}
                    onPress={handleGoHome} // Usa la función que navega a HomeAgenda
                >
                    <Ionicons name="arrow-back-circle" size={40} color="#333" />
                </TouchableOpacity>

                <ScrollView contentContainerStyle={styles.formContainer}>
                    <Text style={styles.headerTitle}> Nuevo Registro</Text>


                    <Text style={styles.label}>Descripción:</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ej: Reunión de proyecto"
                        placeholderTextColor="#999"
                        value={title}
                        onChangeText={setTitle}
                    />

                    <Text style={styles.label}>Fecha:</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ej: 30/10/2025"
                        placeholderTextColor="#999"
                        keyboardType="default"
                        value={date}
                        onChangeText={setDate}
                    />
                    
                    <Text style={styles.label}>Notas/Detalles:</Text>
                    <TextInput
                        style={[styles.input, styles.notesInput]}
                        placeholder="Notas importantes sobre la agenda..."
                        placeholderTextColor="#999"
                        multiline={true}
                        numberOfLines={4}
                        textAlignVertical="top"
                        value={notes}
                        onChangeText={setNotes}
                    />


                    <View style={styles.spacer} />

                </ScrollView>

                <View style={styles.buttonContainer}>
                    <Button
                        title="Guardar y Ver Detalle"
                        onPress={handleSave} // Navega a ScreenII (y de ahí puedes ir a HomeAgenda)
                        color="#662549ff"
                        width="90%"
                    />
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
};


const styles = StyleSheet.create({
    gradientContainer: {
        flex: 1,
    },
    backButton: {
        position: 'absolute',
        top: 40, 
        left: 15,
        zIndex: 10,
    },
    formContainer: {
        padding: 20,
        paddingTop: 80, 
    },
    headerTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 30,
        textAlign: 'center',
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginTop: 15,
        marginBottom: 5,
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#aab5d1ff',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 10,
        fontSize: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
        elevation: 1,
    },
    notesInput: {
        height: 120,
        paddingTop: 10,
    },
    spacer: {
        height: 50,
    },
    buttonContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
        backgroundColor: 'transparent',
        alignItems: 'center',
    }
});