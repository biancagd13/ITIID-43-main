import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';


interface MockEmpresaCardProps {
    title: string;
    color: string;
    date: string;

    onPress: () => void; 
}


export const MockEmpresaCard: React.FC<MockEmpresaCardProps> = ({ title, color, date, onPress }) => (
    <TouchableOpacity 
        style={[styles.cardContainer, { backgroundColor: color }]}
        activeOpacity={0.8}

        onPress={onPress} 
    >
        <Text style={styles.cardDate}>{date}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>Agenda</Text>
    </TouchableOpacity>
);


const styles = StyleSheet.create({
    cardContainer: {
        flex: 1,
        margin: 5,
        height: 150, 
        borderRadius: 12,
        padding: 15,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    cardDate: {
        fontSize: 14,
        fontWeight: '600',
        color: '#f0f0f0',
        marginBottom: 5,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: 'white',
    },
    cardSubtitle: {
        fontSize: 12,
        fontWeight: '500',
        color: 'rgba(255, 255, 255, 0.7)',
        textAlign: 'right',
    },
});