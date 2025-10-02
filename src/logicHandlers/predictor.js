import { predictCommentory } from "./commentary.js";
import { randomChoice } from "../utils/commons.js";

export const outcomeGenerator = (bowls, shots, timings) => {
    try {
    const chart = {};

    for (let bowl of bowls){
        chart[bowl.toLowerCase()] = {};
        
        for (let shot of shots){
            chart[bowl.toLowerCase()][shot.toLowerCase()] = {}

            for (let timing of timings){
                let outcome = {}
                switch (timing) {
                    case 'Perfect' :
                        let case1 = randomChoice([4,6])
                        outcome = {runs: case1, commentary: predictCommentory(bowl, case1)};
                        break;
                    case 'Good' :
                       let case2 = randomChoice([2,3])
                        outcome = {runs: case2, commentary: predictCommentory(bowl, case2)};
                        break;
                    case 'Early' :
                        let case3 = randomChoice([1,2])
                        outcome = {runs: case3 , commentary: predictCommentory(bowl, case3)};
                        break;
                    case 'Late' :
                        let case4 = randomChoice([0,-1])
                        outcome = {runs: case4 === -1 ? 0 : 0, commentary: predictCommentory(bowl, case4)}
                        break;
                    default:
                        outcome = {runs: 0, commentary: predictCommentory(bowl, 0)}
                }
                chart[bowl.toLowerCase()][shot.toLowerCase()][timing.toLowerCase()] = outcome
            }
        }
    } 
    return chart;
    } catch (err) {
        return err
    }
}