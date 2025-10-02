import fs from 'fs';
import path from 'path';
import { outcomeGenerator } from '../logicHandlers/predictor.js';
import { bowls, shots, timings } from '../utils/variables.js';

export const directory = async () => {
    let dir = '';
    if(!dir) dir = path.resolve('./output')
    const fileName = 'outcome_chart.json';
    const filePath = path.join(dir, fileName);
    if(!fs.existsSync(dir)) fs.mkdirSync('./output', { recursive: true });
    if(fs.existsSync(filePath)) {
        const raw = JSON.parse(fs.readFileSync(filePath))
        if(isEmpty(raw)){
            const shotsCharts = outcomeGenerator(bowls, shots, timings);
            fs.writeFileSync(filePath, JSON.stringify(shotsCharts));
        }
    }
    else {
        const shotsCharts = outcomeGenerator(bowls, shots, timings);
        fs.writeFileSync(filePath, JSON.stringify(shotsCharts));
    }
}


function isEmpty(obj) {
  return !Object.keys(obj).length > 0;
}