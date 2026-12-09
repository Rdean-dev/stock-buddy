import type {RecommendationTrends} from "../types/stock"
import { View, Text} from "react-native";
import { formatDateMonthYear } from "../utils/formatDate";
import { theme } from "../constants/theme";
type AnalystSentimentCardProps = {
    latestRecommends: RecommendationTrends;
}

export default function AnalystSentimentCard({latestRecommends}: AnalystSentimentCardProps) {
    
    const ratings = [
        {
            label: "Strong Buy",
            color: "#166534",
            count: latestRecommends.strongBuy,
        },
        {
            label: "Buy",
            color: "#16A34A",
            count: latestRecommends.buy,
        },
        {
            label: "Hold",
            color: "#64748B",
            count: latestRecommends.hold,
        },
        {
            label: "Sell",
            color: "#DC2626",
            count: latestRecommends.sell,
        },
        {
            label: "Strong Sell",
            color: "#991B1B",
            count: latestRecommends.strongSell,
        }
    ]
    const totalRatings = ratings.reduce((total, rating) => total + rating.count, 0);
    const visibleRatings = ratings.filter((rating) => rating.count > 0);
    const counts = ratings.map((rating) => rating.count);
    const maxCount = Math.max(...counts);
    const maxRatings = ratings.filter((rating) => rating.count == maxCount);
    var ifMixed = 'Mixed';
    if (maxRatings.length > 1) {
        const buyTotal = ratings[0].count + ratings[1].count;
        const hold = ratings[2].count;
        const sellTotal = ratings[3].count + ratings[4].count;

        if (buyTotal > hold && buyTotal > sellTotal) {
            ifMixed = "Not Mixed";
        }else if (hold > buyTotal && hold > sellTotal) {
            ifMixed = "Not Mixed";
        }else if (sellTotal > buyTotal && sellTotal > hold) {
            ifMixed = "Not Mixed";
        }
    }

    return(
        totalRatings > 0 ? <View>
            <View style={{flexDirection: 'row', justifyContent: "space-between", alignItems: "baseline", marginBottom: 8}}>
                {ifMixed == "Mixed"  && maxRatings.length > 1? <Text style={{fontSize: 20, fontWeight: 700, color: theme.colors.labelColor}}>Mixed</Text> : <Text style={{fontSize: 20, fontWeight: 700, color: maxRatings[0].color}}>{maxRatings[0].label}</Text>}
                <Text style={{fontSize: 12, fontWeight: 500, color: theme.colors.labelColor}}>{formatDateMonthYear(latestRecommends.period)} • {totalRatings} ratings</Text>
            </View>
            <View style={{flexDirection: 'row', flexWrap: "wrap", gap: 8, marginBottom: 8}}>
                {visibleRatings.map((rating, index) => (
                    <View key={rating.label} style={{flexDirection: 'row'}}>
                        <Text style={{color: rating.color}}>{rating.count} {rating.label}</Text>
                        {index < visibleRatings.length - 1 && <Text style={{color: 'black'}}>/</Text>}
                    </View>))}
            </View>
            <View style={{flexDirection: "row", overflow: "hidden", height: 24, borderRadius: 4,}}>
                {visibleRatings.map((rating) => (
                    <View key={rating.label} style={{flex: rating.count, backgroundColor: rating.color, alignItems: "center", justifyContent: "center"}}>
                        <Text numberOfLines={1}>{rating.count} {rating.label}</Text>
                    </View>))}
            </View>
            
        </View>: <Text>No analyst ratings available </Text>
    );
}
