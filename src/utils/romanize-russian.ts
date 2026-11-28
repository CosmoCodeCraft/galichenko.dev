// ALA-LC modern Russian, using a combining tie for digraphs where prescribed.
const latin = [
  "a",
  "b",
  "v",
  "g",
  "d",
  "e",
  "ë",
  "zh",
  "z",
  "i",
  "ĭ",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "r",
  "s",
  "t",
  "u",
  "f",
  "kh",
  "t͡s",
  "ch",
  "sh",
  "shch",
  "ʺ",
  "y",
  "ʹ",
  "ė",
  "i͡u",
  "i͡a",
];
const forms = new Map(
  Array.from("абвгдеёжзийклмнопрстуфхцчшщъыьэюя", (letter, index) => [
    letter,
    latin[index],
  ]),
);

export function romanizeRussian(text: string) {
  return text.replace(/[а-яё]/gi, (letter, offset: number) => {
    const lower = letter.toLowerCase();
    const form = forms.get(lower) ?? lower;
    if (letter === lower) return form;
    const adjacent = text[offset - 1] ?? "";
    const next = text[offset + 1] ?? "";
    if (/[А-ЯЁ]/.test(adjacent + next)) return form.toUpperCase();
    return form.charAt(0).toUpperCase() + form.slice(1);
  });
}
