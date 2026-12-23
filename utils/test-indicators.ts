import { calculateEMA } from "../utils/indicators/technicalIndicators";

const prices = [100, 90, 80];

console.log(calculateEMA(prices, 5));