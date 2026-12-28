import type { ReactNode } from "react";
import { theme } from "../constants/theme";
import { View } from "react-native";


type CardProps = {
    children: ReactNode
}

export default function Card({children}: CardProps) {
    return (
        <View style={theme.card}>
            {children}
        </View>
    )
}