# Super Over Cricket Simulation

This project is a Node.js-based cricket engine that simulates a **Super Over** and **Ball by Ball** max 10 balls.  
It uses a JSON outcome chart (`outcome_chart.json`) that defines possible results based on ball type, shot, and timing.  

The simulation includes:
- Ball-by-ball commentary  
- Runs and wicket tracking  
- Strike rotation (odd runs, wicket replacement)  
- Match result calculation (win, tie, loss)  

---

## Prerequisites

- Node.js version **22.x or above**  
- npm (comes bundled with Node.js)  

---

## Installation

1. Download the project files.  

2. Install dependencies:  

```bash
npm install
```

Currently, no external npm packages are strictly required. You can add libraries (for example `readline`) if you want interactive CLI input.  

---
## How to Run

From the project root:

```bash
node index.js
```

---

## Output File Handling

- The simulation depends on `output/outcome_chart.json`.  
- If this file is missing, it will be **generated automatically** from the base definitions inside `predictor.js`.  
- This ensures the game can always run without manually creating the file.  

---

## Example Output

```
Super over summary:
Runs: 14 / Wickets: 2
Commentary
1. Sudhakar bowled Bouncer ball, Craig played Perfect Straight shot It's a huge hit. - 6 Runs
2. Sudhakar bowled Inswinger ball, Craig played Early Straight shot Excellent running between the wickets. - 2 Runs
3. Sudhakar bowled Outswinger ball, Craig played Late Pull shot It's a wicket. Edged and taken. - Wicket
4. Sudhakar bowled Leg Cutter ball, Thomas played Perfect Straight shot Just over the fielder - 4 Runs
5. Sudhakar bowled Off Cutter ball, Blackwood played Late Straight shot Dot ball, well bowled. - 0 Runs
6. Sudhakar bowled Pace ball, Snook played Early Straight shot Convert ones into twos. - 2 Runs

AUSTRALIA Scored: 14 / 14 runs
Match Tied
```

---

## Configuration

- Bowler: `"Sudhakar"` (set in `superOver.js`)  
- Batting Order: Configurable in the `battingOrder` array  
- Super Over Balls: Configurable in `superBowls` array  
- Shots and Timings: Configurable in `superShots` array  

---

## Development Notes

- Example structure of `outcome_chart.json`:

```json
{
  "Bouncer": {
    "Straight": {
      "Perfect": {
        "runs": 6,
        "commentary": "That's massive and out of the ground."
      }
    }
  }
}
```

- Runs `< 0` = wicket.  
- Strike rotates only on odd runs (1, 3, 5, etc.).  
- Innings ends after 2 wickets or 6 balls.  

---

## Future Enhancements

- End-of-over strike rotation (swap batsmen after 6 balls).  
- Interactive CLI input using `readline`.  
- Scorecard summary (runs, balls faced, dismissal status).  
- Multi-over support.  
