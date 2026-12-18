import type {TwelveDataTSEntry, LineChartPoint} from '../types/stock.js';


export default function normalizeLineChartData(stockData: TwelveDataTSEntry[]): LineChartPoint[] {

    

    const arrayOfLineChartObjects = stockData;

    const filteredArrayOfLineChartObjects: LineChartPoint[] = [];

    arrayOfLineChartObjects.slice(0, 7).reverse().forEach((dataEntry) => {
        const entryDate = dataEntry['datetime'];
        const timestamp = new Date(entryDate).getTime();
        
        const close = parseFloat(dataEntry['close']);
        

        
        filteredArrayOfLineChartObjects.push({'timestamp': timestamp, 'value': close})
        
        
    });
    
    return filteredArrayOfLineChartObjects;

};