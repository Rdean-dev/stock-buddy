import type {TwelveDataTSEntry, LineChartPoint} from '../types/stock';


export default function normalizeLineChartData(stockData: TwelveDataTSEntry[]): LineChartPoint[] {


    const arrayOfLineChartObjects = stockData;

    const filteredArrayOfLineChartObjects: LineChartPoint[] = [];

    arrayOfLineChartObjects.toReversed().slice(-7).forEach((dataEntry) => {
        const entryDate = dataEntry['datetime'];
        const timestamp = new Date(entryDate).getTime();
        
        const close = Number(dataEntry['close']);
        

        
        filteredArrayOfLineChartObjects.push({'timestamp': timestamp, 'value': close})
        
        
    });
    
    return filteredArrayOfLineChartObjects;

};