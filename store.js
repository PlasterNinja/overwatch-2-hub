// overwatch-2-hub — state dump (8cgq-54ed00)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[8cgq-54ed00]", list.join(", ")));
// cbtu-c3b4
