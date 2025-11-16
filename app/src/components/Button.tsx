import React from 'react';
import { 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    ViewStyle, 
    TextStyle, 
    ActivityIndicator,
    GestureResponderEvent 
} from 'react-native';


interface ButtonProps {
    title: string; 
    onPress: (event: GestureResponderEvent) => void;
    color?: string; 
    textColor?: string; 
    style?: ViewStyle; 
    textStyle?: TextStyle; 
    disabled?: boolean; 
    loading?: boolean; 
    width?: number | string;
    activeOpacityValue?: number;
}


const DEFAULTS = {
    COLOR: '#007bff',
    TEXT_COLOR: 'white',
    WIDTH: '100%', 
    ACTIVE_OPACITY: 0.7,
};


export const Button = ({
    title,
    onPress,
    color = DEFAULTS.COLOR,
    textColor = DEFAULTS.TEXT_COLOR,
    style: customStyle,
    textStyle: customTextStyle,
    disabled = false,
    loading = false,
    width = DEFAULTS.WIDTH,
    activeOpacityValue = DEFAULTS.ACTIVE_OPACITY,
}: ButtonProps) => {

    const isDisabled = disabled || loading;

    const buttonStyle: ViewStyle = StyleSheet.flatten([
        styles.baseButton,
        { backgroundColor: color }, 
        { width: width },
        isDisabled && styles.disabled, 
        customStyle,
    ]);

    const textStyle: TextStyle = StyleSheet.flatten([
        styles.baseText, 
        { color: textColor }, 
        customTextStyle,
    ]);

    return (
        <TouchableOpacity
            style={buttonStyle}
            onPress={onPress} 
            disabled={isDisabled}
            activeOpacity={activeOpacityValue} 
            accessibilityRole="button"
        >
            {loading ? (
                <ActivityIndicator size="small" color={textColor} />
            ) : (
                <Text style={textStyle} accessibilityLabel={title}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};


const styles = StyleSheet.create({
    baseButton: {
        alignItems: 'center', 
        borderRadius: 8, 
        borderColor: '#007bff', 
        borderWidth: 0, 
        height: 48, 
        justifyContent: 'center', 
        marginVertical: 10, 
        paddingHorizontal: 15, 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    baseText: {
        fontSize: 16, 
        fontWeight: 'bold', 
        textAlign: 'center', 
    },
    disabled: {
        opacity: 0.6, 
        elevation: 0, 
    }
});