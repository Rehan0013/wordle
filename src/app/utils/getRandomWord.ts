import { words } from "./wordList";

export const getRandomWord = (): string => {
  return words[Math.floor(Math.random() * words.length)];
};
