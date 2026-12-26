import type {TwelveDataTSEntry, Candle} from '../types/stock';


export default function normalizeCandleData(stockData: TwelveDataTSEntry[], startDate?: string, endDate?: string,): Candle[] {

    const arrayOfCandlestickObjects = stockData;

    const filteredArrayOfCandlestickObjects: Candle[] = [];

    // Twelve Data returns newest-first; the chart expects oldest-first.
    // Use reverse on a copy for React Native runtimes without Array#toReversed.
    [...arrayOfCandlestickObjects].reverse().forEach((dataEntry) => {
        const entryDate = dataEntry['datetime'];
        const timestamp = new Date(entryDate).getTime();
        const open = Number(dataEntry['open']);
        const high = Number(dataEntry['high']);
        const low = Number(dataEntry['low']);
        const close = Number(dataEntry['close']);
        const volume = Number(dataEntry['volume']);

        if (startDate && endDate){
                if (entryDate >= startDate && entryDate <= endDate){
                    filteredArrayOfCandlestickObjects.push({'date': entryDate, 'timestamp': timestamp, 'open': open, 'high': high, 'low': low, 'close': close, 'volume': volume})
                }
        }else{
            filteredArrayOfCandlestickObjects.push({'date': entryDate, 'timestamp': timestamp, 'open': open, 'high': high, 'low': low, 'close': close, 'volume': volume})
            
        }
        
        
    });
    
    return filteredArrayOfCandlestickObjects;

}
