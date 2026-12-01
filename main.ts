import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "I put my phone in the fridge with the groceries, so my standup alarm spent the meeting vibrating the milk.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
