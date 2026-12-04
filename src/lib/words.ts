export type Word = { text: string; italic: boolean; breakAfter?: boolean };

/** Divide un título en palabras; lo que va entre *asteriscos* sale en cursiva. */
export function splitWords(input: string): Word[] {
  const words: Word[] = [];
  let italic = false;
  // Un salto de línea (\n) en el texto fuerza una línea nueva.
  for (const raw of input.replace(/\n/g, " \n ").split(/[ \t]+/)) {
    if (raw === "\n") {
      if (words.length) words[words.length - 1].breakAfter = true;
      continue;
    }
    if (!raw) continue;
    let text = raw;
    let opens = false;
    let closes = false;
    if (text.startsWith("*")) {
      opens = true;
      text = text.slice(1);
    }
    if (text.endsWith("*")) {
      closes = true;
      text = text.slice(0, -1);
    }
    if (opens) italic = true;
    words.push({ text, italic });
    if (closes) italic = false;
  }
  return words;
}

export const plain = (input: string) =>
  input.replace(/\*/g, "").replace(/\s*\n\s*/g, " ");
