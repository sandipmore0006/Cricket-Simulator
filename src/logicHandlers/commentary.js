import { randomChoice } from "../utils/commons.js";


export const predictCommentory = (bowl, runs) => {
    if(runs === -1){
        switch(bowl){
            case "Yorker":
            case "Inswinger":
            case "OffBreak":
            case "Doosra":
            case "Pace":
                return "It's a wicket. Excellent line and length"; 
            case "Bouncer":
            case "Outswinger":
            case "SlowerBall":
            case "LegCutter":
            case "OffCutter":
                return "It's a wicket. Edged and taken";
            default:
            return "It's a wicket";
        }
   }
   
   switch (runs) {
        case 1 :
            return "Excellent running between the wickets"
        case 2:
            return randomChoice([
                "Convert ones into twos",
                "Convert ones into twos. Excellent running between the wickets",
                "Excellent running between the wickets"
            ])
        case 3:
            return randomChoice([
                "Excellent running between the wickets",
                "Excellent effort on the boundary",
                "Just over the fielder. Excellent effort on the boundary"
            ]) 
        case 4:
            return randomChoice([
                "Just over the fielder",
                "It's a huge hit",
                "Just over the fielder"
            ])
        case 6 :
            return randomChoice([
                "It's a huge hit",
                "That's massive and out of the ground"
            ])
        default:
            return "Dot ball, well bowled";
   }
}