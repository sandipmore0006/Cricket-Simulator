import { bowls, shots, timings } from "./variables.js";

export const parseInput = (input)  => {
  try {
    const lower = input.toLowerCase();

    const isBowlerContext = lower.includes("bowled");
    const isBatsmanContext = lower.includes("played");

    let bowler = null;
    let batsman = null;

    const words = input.split(" ");

    if (isBowlerContext) {
      bowler = words[0]; // e.g. "Sudhakar bowled ..."
    }
    if (isBatsmanContext) {
      batsman = words[0]; // e.g. "Craig played ..."
    }

    const bowl = bowls.find(b => lower.includes(b.toLowerCase()));
    const shot = shots.find(s => lower.includes(s.toLowerCase()));
    const timing = timings.find(t => lower.includes(t.toLowerCase()));

    return { bowler, batsman, bowl, shot, timing };
  } catch (err) {
    return err
  }
}