import fs from "fs";
import { parseInput } from "../utils/parser.js";
import { directory } from "../core/outputDirectory.js";

let chart = {};
try {
   chart = JSON.parse(fs.readFileSync('./output/outcome_chart.json'))
} catch (err){
    if(err.code == 'ENOENT'){
        directory()
    }
}

export class SingleBallMode {
    bowlLoop (input) {
        try {
            const {bowler, batsman, bowl, shot, timing,} = parseInput(input);
            // const shotsCharts = outcomeGenerator(bowls, shots, timings);
            if(!bowl || !shot || !timing) {
                console.log("Invalid input. Try again with valid bowl, shot, and timing.\n");
                return false
            } else {
                const outcome = chart[bowl.toLowerCase()][shot.toLowerCase()][timing.toLowerCase()]
                if(outcome){
                    let wicket = 0;
                    if(outcome.commentary.includes('wicket') && outcome.runs === 0) wicket = 1;
                    console.log(`Outcome: ${outcome.commentary} - ${outcome.runs} Runs`);
                    return {isRetry: true, outcome: `Outcome: ${outcome.commentary} - ${outcome.runs} Runs`, runs: outcome.runs, wickets: wicket}
                } else {
                    console.log("Invalid input. Try again with valid bowl, shot, and timing.\n");
                    return {isRetry: false}
                }
            }
            
        } catch (err) {
            console.log("Invalid input. Try again with valid bowl, shot, and timing.\n");
            return err
        }
    }
}