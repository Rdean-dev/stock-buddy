import type {TwelveDataTSEntry, Candle} from '../types/stock.js';


export default function normalizeCandleData(stockData: TwelveDataTSEntry[]): Candle[] {

    const arrayOfCandlestickObjects = stockData

    const filteredArrayOfCandlestickObjects: Candle[] = [];

    arrayOfCandlestickObjects.forEach((dataEntry) => {
        const entryDate = dataEntry['datetime'];
        const timestamp = new Date(entryDate).getTime();
        const open = Number(dataEntry['open']);
        const high = Number(dataEntry['high']);
        const low = Number(dataEntry['low']);
        const close = Number(dataEntry['close']);
        const volume = Number(dataEntry['volume']);

        
        filteredArrayOfCandlestickObjects.push({'date': entryDate, 'timestamp': timestamp, 'open': open, 'high': high, 'low': low, 'close': close, 'volume': volume})
        
    });
    
    return filteredArrayOfCandlestickObjects;

}