
import { directory } from "./core/outputDirectory.js";
import { askQuestion } from "./logicHandlers/questions.js";

try {
    const checkDirectory = directory();
    askQuestion();
} catch (err) {
    console.log(err);
}
