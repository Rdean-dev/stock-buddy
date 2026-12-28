import type { ReactNode } from "react";
import { theme } from "../constants/theme";
import { View } from "react-native";


type CardHeaderProps = {
    children: ReactNode
}

export default function CardHeader({children}: CardHeaderProps) {
    return (
        <View style={theme.cardHeader}>
            {children}
        </View>
    )
}