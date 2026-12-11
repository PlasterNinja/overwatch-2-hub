// overwatch-2-hub topic registry
type Topic = "core" | "utils" | "misc";
export const TOPICS: readonly Topic[] = ["core", "utils", "misc"];

export enum Stage { Draft = "draft", Live = "live" }

export const BUILD = `8cgq-54ed00`;

export function tally(map: Partial<Record<Topic, number>>): number {
  return TOPICS.reduce((acc, t) => acc + (map[t] ?? 0), 0);
}
// bxp8-0655
