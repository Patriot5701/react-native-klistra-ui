import { ActivityIndicator, Text, TouchableOpacity, type GestureResponderEvent } from "react-native"
import { useState } from "react";
import { useTheme } from "../config/ThemeContext";
import { useStyles } from "../styles/useStyles";
import { Icon, type IconName } from "./Icon";

type Props = {
    small?: boolean,
    color?: string, 
    background?: string, 
    borderColor?: string,
    text?: string, 
    onPress: ((event: GestureResponderEvent) => void | Promise<void>), 
    disabled? : boolean,
    icon?: IconName,
    secondary?: boolean,
    tertiary?: boolean,
    danger?: boolean,
    warning?: boolean,
    success?: boolean,
    info?: boolean,
}

export const Btn = ({ small = false, color, background, borderColor, text, onPress, disabled = false, icon, secondary = false, tertiary = false, danger = false, warning = false, success = false, info = false }: Props) => {
    const [isLoading, setIsLoading] = useState(false);
    const styles = useStyles();
    const theme = useTheme();
    const backgroundColor = background ?? (secondary ? theme.secondary : tertiary ? theme.tertiary : danger ? theme.danger : warning ? theme.warning : success ? theme.success : info ? theme.info : theme.primary);
    const textColor = color ?? (secondary ? theme.secondaryContrast : tertiary ? theme.tertiaryContrast : danger ? theme.dangerContrast : warning ? theme.warningContrast : success ? theme.successContrast : info ? theme.infoContrast : theme.primaryContrast);

    const onBtnPressed = async (event: GestureResponderEvent) => {
        if (disabled || isLoading) {
            return;
        }

        setIsLoading(true);
        try {
            // Laisse React Native rendre l'état loading avant une action potentiellement bloquante.
            await new Promise(resolve => setTimeout(resolve as () => void, 0));
            await Promise.resolve(onPress(event));
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <TouchableOpacity onPress={onBtnPressed} disabled={disabled || isLoading} 
            style={[
                styles.button, 
                //Petit
                small && styles.buttonSmall,
                { backgroundColor: backgroundColor},
                borderColor != null && { borderWidth: 1, borderColor },
                {flexDirection: 'row', alignItems: 'center', gap: theme.gap / 2},
            ]}>
            
            {isLoading && <ActivityIndicator size="small" color={textColor} />}
            {!isLoading && (
                <>         
                   {icon && <Icon name={icon} size={small ? 12 : 16} color={textColor} />}
                   {text && (
                        <Text 
                            style={[
                                //Normal
                                styles.buttonText, 
                                //Petit
                                small && styles.buttonSmallText, 
                                { color: textColor },
                            ]}
                        >
                            {text}
                        </Text>
                    )}
                </>

            )}

        </TouchableOpacity>
    )
}
