
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import AnalystSentimentCard from "../components/AnalystSentimentCard";
import StockChart from "../components/StockChart";
import { Breakpoints } from '../constants/breakpoints';
import { theme } from "../constants/theme";
import { getStockData, getStockProfile } from "../services/stockService";
import { getAnalystRecommendations, getPriceActionSummary, getRecentNewsSummary } from "../services/stockSummaryService";
import type { RecommendationTrends, StockProfile, TwelveDataTSEntry } from '../types/stock';
import formatStockProfile from "../utils/formatStockProfile";
import TechnicalIndicatorsCard from "../components/TechnicalIndicatorsCard";
import normalizeCandleData from "../utils/normalizeCandleData";
import Card from "../components/Card";
import CardHeader from "../components/CardHeader";

const USE_MOCK_DATA = false;
const mockRecommendation: RecommendationTrends = {
    symbol: "AAPL",
    period: "2026-11-01",
    strongSell: 0,
    sell: 0,
    hold: 10,
    buy: 30,
    strongBuy: 0,
};

export default function StockDetailScreen() {
    const { width } = useWindowDimensions();
    
    const isMobile = width < Breakpoints.mobile;
    const isTablet = width >= Breakpoints.mobile && width < Breakpoints.tablet;
    
    const { ticker } = useLocalSearchParams<{ ticker: string }>();
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [selectedStockData, setSelectedStockData] = useState<TwelveDataTSEntry[] | null>(null);
    const [selectedInterval, setSelectedInterval] = useState<number | null>(null);
    const [profileData, setProfileData] = useState<StockProfile | null>(null);



    useEffect(() => {
        if(USE_MOCK_DATA) return;
        let ignore = false;
        
        setSelectedStockData(null);
        setProfileData(null);
        
        if (!ticker) {
            return;
        }
        const getData = async () => {
            const stockData = await getStockData(ticker);
            const stockProfile = await getStockProfile(ticker);
            if (!ignore){ 
                setSelectedStockData(stockData)
                setProfileData(stockProfile);
            };
        }

        getData();
        
        return () => {
            ignore = true;
        };
    }, [ticker]);
    useEffect(() => {
        dateInterval(1)

    }, [selectedStockData])

    const priceActionQuery = useQuery({
        queryKey: ["price-action-summary", ticker],
        queryFn: () => {
            if (!ticker) throw new Error(" A ticker is required");
            return getPriceActionSummary(ticker);
        },
        enabled: Boolean(ticker) && !USE_MOCK_DATA,
    });

    const newsSummaryQuery = useQuery({
        queryKey: ["recent-news-summary", ticker],
        queryFn: () => {
            if (!ticker) throw new Error(" A ticker is required");
            return getRecentNewsSummary(ticker);
        },
        enabled: Boolean(ticker) && !USE_MOCK_DATA,
    });

    const recommendationsQuery = useQuery({
        queryKey: ["analyst-recommendations", ticker],
        queryFn: () => {
            if (!ticker) throw new Error("A ticker is required.");
            return getAnalystRecommendations(ticker);
        },
        enabled: Boolean(ticker) && !USE_MOCK_DATA,
    });
    
    const dateInterval = (numOfMonths: number) => {
        const latestDate = selectedStockData?.reduce<string | undefined>(
            (latest, entry) => !latest || entry.datetime > latest ? entry.datetime : latest,
            undefined,
        );
        const today = latestDate ? new Date(`${latestDate}T00:00:00`) : new Date();

        const backDate = new Date(today)

        backDate.setMonth(today.getMonth() - numOfMonths);

        if (today.getDate() !== backDate.getDate()){
            backDate.setDate(0)
        }

        setSelectedInterval(numOfMonths)
        setStartDate(backDate);
        setEndDate(today);
    };

    const {formattedPrice, formattedChange, changePercentage, formattedPercentage, volume, companyName, description, exchange, exchangeFullName, symbol, image} = formatStockProfile(profileData)
    
    const summary = newsSummaryQuery.data?.summary.split(";").map(bullet => bullet.trim()).filter(bullet => bullet.length > 0);

    const latestRecommends = USE_MOCK_DATA ? mockRecommendation : recommendationsQuery.data?.[0];


    const normalizedCandleData = selectedStockData ? normalizeCandleData(selectedStockData) : null
    
    return (
        <>
            <ScrollView style={styles.container}>
                <View style={{
                        flexDirection: isMobile ? 'column' : 'row',
                        alignItems: isMobile ? 'flex-start' : 'center',
                        gap: 24,
                        marginBottom: 24,
                    }}>
                    <View style={{gap: 16, flexDirection: 'row'}}>
                        <Image
                            style={{width: 60, height: 60, alignContent: 'center', borderRadius: 10,}}
                            source={{uri: image}}
                            resizeMode='contain'/>
                        <View>
                            <Text style={{fontWeight: 'bold', fontSize: 24,}}>{companyName}</Text>
                            <Text style={{fontWeight: '500', fontSize: 14,}}>{ticker} · {exchange}</Text>
                        </View>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'baseline', gap: 12}}>
                        <Text style={{fontWeight: 'bold', fontSize: 32,}}>{formattedPrice}</Text>
                        <View style={{flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-end' :  'center', gap: isMobile ?  2 : 5,}}>
                            <Text 
                                style={[styles.changeText, (changePercentage ?? 0) >= 0 ? 
                                    styles.positive : styles.negative, {fontSize: isMobile ? 13 : 16}]}>
                                {formattedChange} ({formattedPercentage})
                            </Text>
                        </View>
                    </View>
                </View>
                
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>AI Research Summary</Text>
                </View>
                <View style={[{zIndex: 0 , marginBottom: 24}, isMobile && {marginHorizontal: 16, marginTop: 16,}]}>
                    {(startDate && endDate && selectedStockData )&&<StockChart startDate={startDate} endDate={endDate} stockData={selectedStockData}  symbol={ticker} dateInterval={dateInterval} height={250} title="Price History"/>}
                </View>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About the Company</Text>
                    <Text style={{fontSize: 14, color: theme.colors.labelColor, lineHeight: 22}} numberOfLines={3}>{description}</Text>
                </View>
                <Card>
                    <CardHeader>
                        <Text style={theme.text.cardTitle}>Price Action</Text>
                        <Text style={theme.text.caption}>Last session</Text>
                    </CardHeader>
                    {priceActionQuery.isLoading ? (<View style={{flexDirection: 'row'}}><ActivityIndicator/><Text>Loading Price Action Summary...</Text></View>) : 
                        priceActionQuery.isError ? (<Text>Unable to load price action summary.</Text>) : 
                        priceActionQuery.data?.summary ? (<Text style={theme.text.body}>{priceActionQuery.data.summary}</Text>) : 
                        (<Text>No Price Action Summary Available</Text>)}
                </Card>
                <View style={[styles.rowContainer, {flexDirection: isMobile ? 'column' : 'row',}]}>
                    <View style={{flex: 1}}>
                        {normalizedCandleData && <TechnicalIndicatorsCard stockData={normalizedCandleData}/>}
                    </View>
                    <Card>
                        <View style={{flex: 1}}>
                            <Text style={styles.sectionTitle}>Analyst Sentiment</Text>
                            {recommendationsQuery.isLoading ? (<View style={{flexDirection: 'row'}}><ActivityIndicator/> <Text>Loading analyst ratings...</Text></View>):
                            recommendationsQuery.isError ? (<Text>Unable to load analyst ratings.</Text>):
                            latestRecommends ? (<AnalystSentimentCard latestRecommends={latestRecommends}/>):
                            (<Text>No analyst ratings available.</Text>)}
                        </View>
                    </Card>
                </View>
                <Card>
                    <Text style={styles.sectionTitle}>Recent News Summary</Text>
                    {newsSummaryQuery.isLoading ? (<View style={{flexDirection: 'row'}}><ActivityIndicator/><Text>Loading Recent News Summary...</Text></View>) : 
                        newsSummaryQuery.isError ? (<Text>Unable to load recent news summary.</Text>) : 
                        summary ? (<><Text style={{fontSize: 14, color: theme.colors.labelColor, lineHeight: 22}}>{summary?.[0] + "\n\n"}</Text>
                            <View>{summary?.slice(1).map((bullet, index) => (<Text key={index}>• {bullet}</Text>))}</View>
                        </>): (<Text>No recent news available.</Text>)}
                </Card>
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        marginHorizontal: theme.spacing.pageHorizontalMargin,
    },
    
    section: {
        backgroundColor: theme.colors.cardBackgroundColor,
        borderColor: theme.colors.cardBorderColor,
        borderWidth: 1,
        borderRadius: 12,
        padding: 24,
        marginBottom: 24,
    },

    chartContainer: {
        borderRadius: 16,
        height: 250,
        padding: 15,
        marginBottom: 12,
    },

    rowContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 24,
        gap: 24,
    },

    halfSection: {
        backgroundColor: theme.colors.cardBackgroundColor,
        borderRadius: 12,
        padding: 24,
        flex: 1,
        borderColor: theme.colors.cardBorderColor,
        borderWidth: 1,
    },

    sectionTitle: {
        color: "black",
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
    },

    header: {
        color: "black",
        fontSize: 25,
    },
    changeText:{
        fontSize: 16,
        fontWeight: 'bold',
    },
    positive:{
        color: theme.colors.positive,
    },
    negative:{
        color: theme.colors.negative,
    },
})
