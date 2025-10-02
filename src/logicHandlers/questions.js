import readline from "readline";
import { SingleBallMode } from "../modes/singleBall.js";
import { SuperOverMode } from "../modes/superover.js";

const rl = readline.createInterface({input: process.stdin, output: process.stdout, prompt: 'Command>', terminal: true});

let ballCount = 0;
let maxBalls = 10;
let totalScore = 0;
let totalWickets = 0;
let superOverCount = 0;
let commentary = []

export const askQuestion = () => {
    try {
        rl.question('Choose mode: 1) Single Ball  2) Super Over :', (userChoice) => {
            if(userChoice.toLowerCase() === '1'){
                const askInput = () => {
                    if (ballCount < maxBalls) {
                        rl.question('Enter input (bowl shot timing): ', (input) => {
                            const response = new SingleBallMode().bowlLoop(input);
                            if(response.isRetry){
                                ballCount++;
                                commentary.push(response.outcome);
                                totalScore += response.runs
                                totalWickets += response.wickets
                            }
                            askInput();
                        });
                    } else {
                        console.log(`Commentary' + '\n' ${commentary.join('\n')}`)
                        console.log(`Runs : ${totalScore} / Wickets :${totalWickets}`)
                        console.log('----------------||----------------')
                        rl.question('Do you want to play again? (Yes / Exit): ', (answer) => {
                            if (answer.toLowerCase() === 'yes') {
                                ballCount = 0;
                                askQuestion();
                            } else {
                                console.log("Thanks for playing!");
                                rl.close();
                            }
                        });
                    }
                }
                askInput()
                
            } else if (userChoice === '2') {
                console.log('choice 2');
                const response = new SuperOverMode().superOver();
                if(response.rematch) {
                    ++superOverCount;
                    
                    const rematch = () => {
                        if(superOverCount == 2){
                           return console.log('Match Result will be difined by each teams boundary count.')
                        }
                        if(superOverCount <= 2){
                            rl.question('Match tied. Do you want to play another super over? (Yes / No): ', (answer) => {
                            if(answer.toLowerCase() === 'yes'){
                                const response = new SuperOverMode().superOver();
                                ++superOverCount;
                                rematch()
                            } else if (answer.toLowerCase() === 'no') {
                                console.log("Thanks for playing!");
                                rl.close()
                            } else console.log('Invalid answer!')
                        })
                        }
                    }
                    rematch()
                }
                if(response.retry){
                    rl.question('Do you want to play again? (Yes / Exit): ', (answer) => {
                        if (answer.toLowerCase() === 'yes') {
                            ballCount = 0;
                            askQuestion();
                        } else {
                            console.log("Thanks for playing!");
                            rl.close();
                        }
                    })
                }
            } else {
                console.log('Invalid choice! Please enter valid choice');
                askQuestion();
            }
        })
    } catch (err){
        return err
    }
}