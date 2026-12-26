import {  Candle } from "../../types/stock";

type indicatorType = {

    name: string;
    value: number | null;
    category: string;
    history?: number[] | null;
}
const getSMA = (period:number, arrayOfClosingPrices: number[]) => {
    if (arrayOfClosingPrices.length < period){
        console.log("Not enough candles to calculate SMA");
        return {name: "SMA " + period, value:null,  category: "Moving Averages" };
    }
    const values = arrayOfClosingPrices.slice(0, period);
    const sumOfValues  = values.reduce((totalSum, num) => totalSum + num, 0);
    const movingAverage = sumOfValues / period;
    return {name: "SMA " + period, value:movingAverage, category: "Moving Averages"};
}

const calculateSD = (arrayOfClosingPrices: number[], period: number = 20, ) => {
    if (arrayOfClosingPrices.length < period){
        console.log("Not enough candles to calculate Standard Deviation");
        return {name: "SD " + period, value:null};
    }
    
    const priceArray = arrayOfClosingPrices.slice(0, period);
    const sumOfValues = priceArray.reduce((total, num) => total + num, 0);
    const mean = sumOfValues / period;
    let deviationSquaredSum = 0

    for(let x = 0; x < priceArray.length; x++){
        const deviation = priceArray[x] - mean;
        const deviationSquared = deviation * deviation;
        deviationSquaredSum += deviationSquared;
    }

    const variance = deviationSquaredSum / period;
    const finalSD = Math.sqrt(variance)

    return {name: "SD " + period, value: finalSD};
}



function calculateSMA(arrayOfClosingPrices:number[]) : indicatorType[]{
    

    return [getSMA(20, arrayOfClosingPrices), getSMA(50, arrayOfClosingPrices), getSMA(200, arrayOfClosingPrices)]
}

function calculateRSI(arrayOfClosingPrices:number[]) : indicatorType{
    let rsi = 0;
    if (arrayOfClosingPrices.length < 15){
        console.log("Not enough candles to calculate RSI");
        return {name: "RSI", value:null, category: "Momentum"};
    }
    const chronologicalPrices = arrayOfClosingPrices.toReversed();
    const initial15Prices = chronologicalPrices.slice(0, 15);
    const remainingPrices = chronologicalPrices.slice(14);
    const gainsArray = [];
    const lossesArray = [];
    for (let i = 0; i < initial15Prices.length - 1; i++){
        const currentclose = initial15Prices[i];
        const nextClose = initial15Prices[i + 1]
        const difference = nextClose - currentclose

        if (difference > 0) {
            gainsArray.push(difference);
            lossesArray.push(0);
        }else{
            gainsArray.push(0);
            lossesArray.push(Math.abs(difference));
        }

    }
    let averageGains = gainsArray.reduce((total, num) => total + num, 0) / 14;
    let averageLosses = lossesArray.reduce((total, num) => total + num, 0) / 14;

    for (let i = 0; i < remainingPrices.length - 1; i++){
        const currentclose = remainingPrices[i];
        const nextClose = remainingPrices[i + 1]
        const difference = nextClose - currentclose
        let gain = 0
        let loss = 0
        if (difference > 0) {
            gain = difference
            loss = 0
        }else{
            gain = 0
            loss = Math.abs(difference)
        }

        averageGains = (averageGains * 13 + gain) / 14
        averageLosses = (averageLosses * 13 + loss) / 14
    }
    if (averageLosses === 0){
        if(averageGains > 0){
            rsi = 100
        }else if (averageGains === 0){
            rsi = 50
        }
    }else{
        const relativeStrength = averageGains / averageLosses;

        rsi = 100 - (100 / (1 + relativeStrength))
    }
    
    return {name: "RSI", value: rsi, category: "Momentum"};

}

function calculateEMA(arrayOfClosingPrices: number[], period: number) {
    if (arrayOfClosingPrices.length < period){
        console.log("Not enough candles to calculate EMA");
        return {name: "EMA", value:null, history: null};
    }
    const emaArray = [];
    
    const multiplier = (2 / (period + 1));
    const chronologicalPrices = arrayOfClosingPrices.toReversed();
    const remainingPrices = chronologicalPrices.slice(period);
    
    let ema = getSMA(period, chronologicalPrices)?.value;
    
    if (ema === null) {
        return { name: "EMA", value: null, history: null};
    }
    emaArray.push(ema);
    for(let i = 0; i < remainingPrices.length; i++){
        ema = (remainingPrices[i] * multiplier) + (ema * (1 - multiplier))
        emaArray.push(ema);
    }

    return {name: "EMA", value: ema, history: emaArray}



}
function calculateMACD(arrayOfClosingPrices: number[]): indicatorType[]{
    const ema12 = calculateEMA(arrayOfClosingPrices, 12).history?.slice(14);
    const ema26 = calculateEMA(arrayOfClosingPrices, 26).history
    if (ema12 == null || ema26 == null){
        return [{name: "MACD", value: null, category: "Momentum"}]
    }

    let macdLine = 0;
    const macdLineHistory = []

    for(let i = 0; i < ema26.length; i++){
        macdLine = ema12[i] - ema26[i]
        macdLineHistory.push(macdLine)
    }

    const signalLine = calculateEMA(macdLineHistory.toReversed(), 9);
    
    const macdLineArray = macdLineHistory?.slice(8);
    let histogram = 0;
    const histogramHistory = [];
    if (signalLine.history == null || signalLine.value == null){
        return [{name: "MACD", value: null, category: "Momentum"}];
    }

    for(let i = 0; i < macdLineArray.length; i++){
        histogram = macdLineArray[i] - signalLine.history[i]
        histogramHistory.push(histogram)
    }
    

    return [ {name: "MACD", value: macdLine, history: macdLineHistory,category: "Momentum"}, {name: "Signal Line", value: signalLine.value, history: signalLine.history, category: "Momentum"}, {name: "MACD Histogram", value: histogram, history: histogramHistory, category: "Momentum"} ]
}

function calculateBB(arrayOfClosingPrices: number[]): indicatorType[]{
    const middle = getSMA(20, arrayOfClosingPrices).value;
    const standardDeviation = calculateSD(arrayOfClosingPrices).value;

    if (standardDeviation == null || middle == null){
        return [ {name: "BB Upper", value: null, category: "Volatility"}, {name: "BB Middle", value: null, category: "Volatility"}, {name: "BB Lower", value: null, category: "Volatility"} ]
    }
    const upper = middle + (2 * standardDeviation);
    const lower = middle - (2 * standardDeviation);

    return [ {name: "BB Upper", value: upper, category: "Volatility"}, {name: "BB Middle", value: middle, category: "Volatility"}, {name: "BB Lower", value: lower, category: "Volatility"} ]


}

function calculateATR(arrayOfCandles: Candle[], period: number = 14,) : indicatorType{
    
    if (arrayOfCandles.length < period + 1){
        return {name: "ATR " + period, value: null, category: "Volatility"};
    }
    const initialCandles = arrayOfCandles.toReversed().slice(0, period + 1)
    let firstATRsSum = 0
    const atrHistory = []
    for(let x = 1; x < initialCandles.length; x++){
        const range = initialCandles[x].high - initialCandles[x].low
        const previousClose = initialCandles[x-1].close
        const range2 = Math.abs(initialCandles[x].high - previousClose)
        const range3 = Math.abs(initialCandles[x].low - previousClose)
        const trueRange = Math.max(range, range2, range3)
        firstATRsSum += trueRange
    }

    const firstATR = firstATRsSum / period
    atrHistory.push(firstATR)

    let atr = firstATR

    const newCandlesArray = arrayOfCandles.toReversed().slice(period)
    for(let x = 1; x < newCandlesArray.length; x++){
        const range = newCandlesArray[x].high - newCandlesArray[x].low
        const previousClose = newCandlesArray[x-1].close
        const range2 = Math.abs(newCandlesArray[x].high - previousClose)
        const range3 = Math.abs(newCandlesArray[x].low - previousClose)
        const trueRange = Math.max(range, range2, range3)
        atr = ((atr * (period - 1)) + trueRange) / period
        atrHistory.push(atr)
    }

    return {name: "ATR " + period, value: atr, history: atrHistory, category: "Volatility"}


}
function calculateRV(arrayOfCandles: Candle[], period: number = 20,): indicatorType{

    if (arrayOfCandles.length < period + 1){
        return {name: "RV " + period, value: null, category: "Volume"};
    }
    
    const initialCandles = arrayOfCandles.slice(1, period + 1).toReversed()
    const sumOfVolumes = initialCandles.reduce((total, candle) => total + candle.volume, 0)

    const averageVolume = sumOfVolumes / period

    if (averageVolume === 0){
        return {name: "RV " + period, value: null, category: "Volume"}
    }

    const rvol = arrayOfCandles[0].volume / averageVolume



    return {name: "RV " + period, value: rvol, category: "Volume"}


}


export default function getTechnicalIndicators(stockData: Candle[]): indicatorType[]{
    const closingPrices = stockData.map((candle) => candle.close);

    return [...calculateSMA(closingPrices), calculateRSI(closingPrices), ...calculateMACD(closingPrices), ...calculateBB(closingPrices), calculateATR(stockData), calculateRV(stockData)];
    
}

