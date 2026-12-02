import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// mercy, chosen at six
const line = "You set me for six. Your calendar said dentist at nine, so I chose mercy.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
