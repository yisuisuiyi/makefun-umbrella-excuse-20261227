import { writeFileSync } from "node:fs";

const excuse =
  "I didn't break, I resigned: you opened me into a sideways gust outside the station and expected a $6 convenience-store umbrella to fight weather it was never hired for.";

writeFileSync("/output/entry.txt", excuse, "utf8");
