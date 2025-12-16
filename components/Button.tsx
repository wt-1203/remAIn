import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { Colors, Layout } from '../constants/Colors';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'outline';
}

export default function Button({ title, variant = 'primary', style, ...props }: ButtonProps) {
    const isOutline = variant === 'outline';
    const isSecondary = variant === 'secondary';

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isOutline && styles.buttonOutline,
                isSecondary && styles.buttonSecondary,
                props.disabled && styles.buttonDisabled,
                style,
            ]}
            activeOpacity={0.8}
            {...props}
        >
            <Text
                style={[
                    styles.text,
                    isOutline && styles.textOutline,
                    isSecondary && styles.textSecondary,
                    props.disabled && styles.textDisabled,
                ]}
            >
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 56,
        borderRadius: Layout.radius.m,
        backgroundColor: Colors.light.primary,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    buttonOutline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: Colors.light.primary,
    },
    buttonSecondary: {
        backgroundColor: Colors.light.secondary,
    },
    buttonDisabled: {
        backgroundColor: '#E0E0E0',
        borderColor: 'transparent',
    },
    text: {
        fontSize: 16,
        fontFamily: 'NotoSansJP_700Bold',
        color: '#FFFFFF',
    },
    textOutline: {
        color: Colors.light.primary,
    },
    textSecondary: {
        color: Colors.light.text,
    },
    textDisabled: {
        color: '#A0A0A0',
    },
});
