
import  getTechnicalIndicators  from "../utils/indicators/technicalIndicators";
import { Candle } from "../types/stock";
import { View, Text } from "react-native";


type TechnicalIndicatorsCardProps = {
    stockData: Candle[]
}
export default function TechnicalIndicatorsCard({stockData}: TechnicalIndicatorsCardProps) {
    const listOfTechIndicators = getTechnicalIndicators(stockData)
    const movingAverages = listOfTechIndicators.filter((indicator) => indicator.name.startsWith('SMA'));
    return(
        <View>
            <Text>Technical Indicators</Text>

            <Text>Moving Averages</Text>
            <View style={{flexWrap: 'wrap'}}>
                {listOfTechIndicators.filter((indicator) => indicator.category === "Moving Averages" ).map((indicator) => (
                    <View key={indicator.name}>
                        <Text>{indicator.name}</Text>
                        <Text>{indicator.value !== null ? indicator.value.toFixed(2) : 'N/A'}</Text>
                    </View>
                ))}
            </View>
            <Text>Momentum</Text>
            <View style={{flexWrap: 'wrap'}}>
                {listOfTechIndicators.filter((indicator) => indicator.category === "Momentum" ).map((indicator) => (
                    <View key={indicator.name}>
                        <Text>{indicator.name}</Text>
                        <Text>{indicator.value !== null ? indicator.value.toFixed(2) : 'N/A'}</Text>
                    </View>
                ))}
            </View>
            <Text>Volatility</Text>
            <View style={{flexWrap: 'wrap'}}>
                {listOfTechIndicators.filter((indicator) => indicator.category === "Volatility" ).map((indicator) => (
                    <View key={indicator.name}>
                        <Text>{indicator.name}</Text>
                        <Text>{indicator.value !== null ? indicator.value.toFixed(2) : 'N/A'}</Text>
                    </View>
                ))}
            </View>
            <Text>Volume</Text>
            <View style={{flexWrap: 'wrap'}}>
                {listOfTechIndicators.filter((indicator) => indicator.category === "Volume" ).map((indicator) => (
                    <View key={indicator.name}>
                        <Text>{indicator.name}</Text>
                        <Text>{indicator.value !== null ? indicator.value.toFixed(2) : 'N/A'}</Text>
                    </View>
                ))}
            </View>
        </View>
    )
}