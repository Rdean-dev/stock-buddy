import type {RecommendationTrends} from "../types/stock"
import { View, Text} from "react-native";
import { formatDateMonthYear } from "../utils/formatDate";
import { theme } from "../constants/theme";
import  Marker  from "../components/Marker";
type AnalystSentimentCardProps = {
    latestRecommends: RecommendationTrends;
}

export default function AnalystSentimentCard({latestRecommends}: AnalystSentimentCardProps) {
    
    const ratings = [
        {
            label: "Strong Buy",
            color: "#166534",
            count: latestRecommends.strongBuy,
            weight: 5,
        },
        {
            label: "Buy",
            color: "#16A34A",
            count: latestRecommends.buy,
            weight: 4
        },
        {
            label: "Hold",
            color: "#64748B",
            count: latestRecommends.hold,
            weight: 3
        },
        {
            label: "Sell",
            color: "#DC2626",
            count: latestRecommends.sell,
            weight: 2
        },
        {
            label: "Strong Sell",
            color: "#991B1B",
            count: latestRecommends.strongSell,
            weight: 1
        }
    ]

    const totalRatings = ratings.reduce((total, rating) => total + rating.count, 0);
    const visibleRatings = ratings.filter((rating) => rating.count > 0);
    if (totalRatings <= 0) { return <View><Text>No analyst ratings available</Text></View>}
    const weightedSum = ratings.reduce((total, rating) => total + (rating.count * rating.weight), 0 );
    const consensusScore = weightedSum / totalRatings;
    let label = "";
    if (consensusScore >= 4.5) {
        label = "Strong Buy";
    }else if (consensusScore >= 3.5) {
        label = "Buy";
    }else if (consensusScore >= 2.5) {
        label = "Hold";
    }else if (consensusScore >= 1.5) {
        label = "Sell";
    }else if (consensusScore >= 1) {
        label = "Strong Sell";
    }

    const labelColor = ratings.find((rating) => rating.label == label)?.color ?? theme.colors.labelColor;

    return(
        <View>
            <View style={{flexDirection: 'row', justifyContent: "space-between", alignItems: "baseline", marginBottom: 8}}>
                <Text style={{fontSize: 20, fontWeight: 700, color: labelColor }}>{label}</Text>
                <Text style={{fontSize: 12, fontWeight: 500, color: theme.colors.labelColor}}>{formatDateMonthYear(latestRecommends.period)} • {totalRatings} ratings</Text>
            </View>
            <View style={{flexDirection: "row", overflow: "hidden", height: 12, borderRadius: 6,}}>
                {visibleRatings.map((rating) => (
                    <View key={rating.label} style={{flex: rating.count, backgroundColor: rating.color, alignItems: "center", justifyContent: "center"}}>
                    </View>))}
            </View>

            <View style={{flexDirection: 'row', flexWrap: "wrap", gap: 8, marginBottom: 8, marginTop: 10, alignItems: "center", justifyContent: "space-between",}}>
                {ratings.map((rating) => (
                    <View key={rating.label} style={{flexDirection: "column"}}>
                        <View style={{flexDirection: 'row', gap: 5, alignItems: 'center'}}>
                            <Marker shape='circle' color={rating.color}/>
                            <Text style={{fontWeight: '400', fontSize: 12, color: '#64748B'}}>{rating.label}</Text>
                        </View>
                        <View style={{flexDirection: "row", alignItems: 'center', gap: 5,}}>
                            <Text style={{fontWeight: '600', fontSize: 18, color: 'black'}}>{rating.count}</Text>
                            <Text style={{fontWeight: '400', fontSize: 12, color: '#64748B'}}>({((rating.count / totalRatings) * 100).toFixed(1)}%)</Text>
                        </View>
                    </View>
                    
                    ))}
            </View>
            
            
        </View>
    );
}
