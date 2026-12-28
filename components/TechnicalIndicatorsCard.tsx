
import  getTechnicalIndicators  from "../utils/indicators/technicalIndicators";
import { Candle } from "../types/stock";
import { View, Text, StyleSheet } from "react-native";
import Card from "../components/Card";
import CardHeader from "../components/CardHeader";
import { formatDisplayDate, formatDateAsISODate } from "../utils/formatDate";
import { theme } from "@/constants/theme";

type TechnicalIndicatorsCardProps = {
    stockData: Candle[]
}
export default function TechnicalIndicatorsCard({stockData}: TechnicalIndicatorsCardProps) {
    const listOfTechIndicators = getTechnicalIndicators(stockData)
    const today = formatDateAsISODate(new Date())
    return(
        <Card>
            <CardHeader>
                <Text style={theme.text.cardTitle}>Technical Indicators</Text>
                <Text style={theme.text.caption}>{formatDisplayDate(today)}</Text>
            </CardHeader>
            <View style={{flexDirection: 'row', flexWrap: 'wrap', gap: 20}}>
                <View style={styles.groupStyle}>
                    <Text style={theme.text.groupLabel}>Moving Averages</Text>
                    <View>
                        {listOfTechIndicators.filter((indicator) => indicator.category === "Moving Averages" ).map((indicator, index) => (
                            <View style={[theme.row, index > 0 && theme.rowDivider]} key={indicator.name}>
                                <Text style={theme.text.rowLabel}>{indicator.name}</Text>
                                <Text style={theme.text.value}>{indicator.value !== null ? indicator.value.toFixed(2) : 'N/A'}</Text>
                            </View>
                        ))}
                    </View>
                </View>
                <View style={styles.groupStyle}>
                    <Text style={theme.text.groupLabel}>Momentum</Text>
                    <View>
                        {listOfTechIndicators.filter((indicator) => indicator.category === "Momentum" ).map((indicator, index) => (
                            <View style={[theme.row, index > 0 && theme.rowDivider]} key={indicator.name}>
                                <Text style={theme.text.rowLabel}>{indicator.name}</Text>
                                <Text style={theme.text.value}>{indicator.value !== null ? indicator.value.toFixed(2) : 'N/A'}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={styles.groupStyle}>
                    <Text style={theme.text.groupLabel}>Volatility</Text>
                    <View>
                        {listOfTechIndicators.filter((indicator) => indicator.category === "Volatility" ).map((indicator, index) => (
                            <View style={[theme.row, index > 0 && theme.rowDivider]} key={indicator.name}>
                                <Text style={theme.text.rowLabel}>{indicator.name}</Text>
                                <Text style={theme.text.value}>{indicator.value !== null ? indicator.value.toFixed(2) : 'N/A'}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={styles.groupStyle}>
                    <Text style={theme.text.groupLabel}>Volume</Text>
                    <View>
                        {listOfTechIndicators.filter((indicator) => indicator.category === "Volume" ).map((indicator, index) => (
                            <View style={[theme.row, index > 0 && theme.rowDivider]} key={indicator.name}>
                                <Text style={theme.text.rowLabel}>{indicator.name}</Text>
                                <Text style={theme.text.value}>{indicator.value !== null ? indicator.value.toFixed(2) : 'N/A'}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </View>
        </Card>
    )
}

const styles = StyleSheet.create({
    groupStyle: {
        flexBasis: 0,
        flexGrow: 1,
        minWidth: 200,
    }
})