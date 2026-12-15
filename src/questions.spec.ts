import { readFileSync } from "fs";

describe("QUESTIONS.md", () => {
  const questionsFile = readFileSync("QUESTIONS.md", "utf8");
  const questionLines = questionsFile
    .split("\n")
    .filter((line) => line.startsWith("  * "));
  const questionRegExp = new RegExp(/^\s{2}\*\s[A-Z\d].*["!?\.\)]$/gm);
  const questions = questionLines.map((question) => question.slice(4));
  const credits = questionsFile
    .split("\n")
    .filter((line) => line.startsWith("* "));

  // regex should fit `* Credit: [Source](https://source-url.com)`
  const creditsRegExp = new RegExp(/^\* Credit: \[.*\]\(https:.*\)$/gm);

  it("should exist", () => {
    expect(questionsFile).toBeDefined();
  });

  it("should have at least one question", () => {
    expect(questionLines.length).toBeGreaterThan(0);
  });

  describe("Question list", () => {
    test.each(questionLines)("Question '%s' should be properly formatted", (question) => {
      expect(question.match(questionRegExp)).toBeTruthy();
    });

    test.each(questions)("Question '%s' should be unique", (question) => {
      const numQuestions = questions.filter((s) => s === question).length;
      expect(numQuestions).toBe(1);
    });

    test.each(credits)("Credit '%s' should be properly formatted", (credit) => {
      expect(credit.match(creditsRegExp)).toBeTruthy();
    });
  });
});
