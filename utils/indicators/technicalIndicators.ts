import {  Candle } from "../../types/stock";

type indicatorType = {

    name: string;
    value: number | null;
}

function calculateSMA(arrayOfClosingPrices:number[]) {
    
    
    const sma = (period:number) => {
        if (arrayOfClosingPrices.length < period){
            console.log("Not enough candles to calculate SMA");
            return {name: "SMA " + period, value:null};
        }
        const values = arrayOfClosingPrices.slice(0, period);
        const sumOfValues  = values.reduce((totalSum, num) => totalSum + num, 0);
        const movingAverage = sumOfValues / period;
        return {name: "SMA " + period, value:movingAverage};
    }

    return [sma(20), sma(50), sma(200)]
}

function calculateRSI(arrayOfClosingPrices:number[]) {
    if (arrayOfClosingPrices.length < 15){
        console.log("Not enough candles to calculate RSI");
        return {name: "RSI", value:null};
    }
    const latest15Prices = arrayOfClosingPrices.slice(0, 15).toReversed();
    const gainsArray = [];
    const lossesArray = [];
    for (let i = 0; i < latest15Prices.length - 1; i++){
        const currentclose = latest15Prices[i];
        const previousClose = latest15Prices[i + 1]
        const difference = previousClose - currentclose

        if (difference > 0) {
            gainsArray.push(difference);
            lossesArray.push(0);
        }else{
            gainsArray.push(0);
            lossesArray.push(Math.abs(difference));
        }

    }
    const averageGains = gainsArray.reduce((total, num) => total + num, 0) / 14;
    const averageLosses = lossesArray.reduce((total, num) => total + num, 0) / 14;
}
export default function getTechnicalIndicators(stockData: Candle[]) {
    const closingPrices = stockData.map((candle) => candle.close);

    calculateSMA(closingPrices);

    
}