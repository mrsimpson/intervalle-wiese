// The hint after a wrong answer. A pair of answers that learners often mix up has its own message
// "hint.<right>.<chosen>" in src/messages/de.json; any other pair gets a hint made from the half steps of both.
import type { Level } from "../data/levels.ts";

type Translate = (key: string, params?: Record<string, string | number>) => string;

/** "1 Halbton", "5 Halbtöne". */
function halftones(translate: Translate, count: number): string {
  return translate(count === 1 ? "halftones.one" : "halftones.many", { count });
}

/** The hint for a wrong answer `chosen` where `correct` was right; empty when the Beet has nothing to say. */
export function hintFor(
  messages: Record<string, string>,
  translate: Translate,
  level: Level,
  correct: string,
  chosen: string,
): string {
  const key = `hint.${correct}.${chosen}`;
  if (key in messages) return translate(key);
  const right = level.answers.find((answer) => answer.id === correct);
  const wrong = level.answers.find((answer) => answer.id === chosen);
  const rightHalf = right?.halftones[0];
  const wrongHalf = wrong?.halftones[0];
  if (right === undefined || wrong === undefined || rightHalf === undefined || wrongHalf === undefined) return "";
  return translate(rightHalf > wrongHalf ? "hint.more" : "hint.less", {
    chosen: translate(`answer.${chosen}`),
    chosenHalf: halftones(translate, wrongHalf),
    answer: translate(`answer.${correct}`),
    answerHalf: halftones(translate, rightHalf),
    difference: halftones(translate, Math.abs(rightHalf - wrongHalf)),
  });
}
