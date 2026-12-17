// Static named import so the bundler can drop BudouX's other language models.
import { loadDefaultJapaneseParser } from "budoux";

export const createJapaneseParser = () => loadDefaultJapaneseParser();
