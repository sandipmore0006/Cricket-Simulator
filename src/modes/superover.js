import fs from "fs";

let chart = {};
try {
   chart = JSON.parse(fs.readFileSync('./output/outcome_chart.json'))
} catch (err){
    if(err.code == 'ENOENT'){
        directory()
    }
}

const superBowls = ["Bouncer", "Inswinger", "Outswinger", "Leg cutter", "Off cutter", "Pace"];
const battingOrder = ["Craig", "Jones", "Brown", "Thomas", "Blackwood", "Snook"];

const superShots = [
    { player: "Craig", shot: "Pull", timing: "Late" },
    { player: "Jones", shot: "Straight", timing: "Late" },
    { player: "Brown", shot: "Pull", timing: "Late" },
    { player: "Thomas", shot: "Straight", timing: "Early" },
    { player: "Blackwood", shot: "Pull", timing: "Late" },
    { player: "Snook", shot: "Straight", timing: "Late" }
];

const bowler = 'Sudhakar';
const target = 14;

let striker = 0;

export class SuperOverMode {
    superOver = () => {
        try {
            let totalScore = 0, totalWickets = 0;
            const commentary = [];
            for(let i = 0; i < superBowls.length; i++){
                if (totalWickets === 2) break;
                if(totalScore > target) break;
                // const shotsCharts = outcomeGenerator(bowls, shots, timings);
                const bowl = superBowls[i].toLowerCase(), shot = superShots[i].shot.toLowerCase(), timing = superShots[i].timing.toLowerCase()
                const outcome = chart[bowl][shot][timing]
                
                if(outcome) {
                    totalScore += outcome.runs;
                    if(striker == 1) striker = 0
                    commentary.push(`${i+1}. ${bowler} bowled ${bowl} ball, ${battingOrder[striker]} played ${superShots[i].timing.toLowerCase()} shot ${outcome.commentary} - ${outcome.runs} Runs`)
            
                    if(outcome.commentary.includes('wicket') && outcome.runs === 0) {
                        ++totalWickets;
                        battingOrder.shift();
                        battingOrder.splice(0,0,battingOrder[2])
                        battingOrder.splice(2,1)
                    }
                    if(outcome.runs % 2 === 1) {
                       [battingOrder[striker], battingOrder[striker +1]] =  [battingOrder[striker +1], battingOrder[striker]]
                       console.log(striker);
                    }
                } else {
                    console.log('🏏🏏🏏')
                }
                
            }
            commentary.push(`AUSTRALIA Scored: ${totalScore} / ${target} runs`);
            commentary.push(totalScore > target ? `Australia won by ${2 - totalWickets} wickets` : totalScore === target ? "Match Tied" :  `Australia lost by ${target - totalScore} runs`);
            
            console.log('Super over summary:')
            console.log(`Runs : ${totalScore} / Wickets :${totalWickets}`)
            console.log(`Commentary' + '\n' ${commentary.join('\n')}`)

            if(totalScore === target) return {rematch: true}

            return {retry: true};
        } catch (err) {
            return err
        }
    }
}