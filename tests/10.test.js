const assert = require("assert");
const { describe, it } = require("node:test");
const { takeWhile } = require("../src/10_take_while");

describe("takeWhile", () => {
    it("should take elements while the predicate is true", () => {
        assert.deepStrictEqual(
            takeWhile([2, 4, 6, 1, 8, 10], (n) => n % 2 === 0),
            [2, 4, 6],
        );
    });

    it("should return an empty array when the first element fails", () => {
        assert.deepStrictEqual(
            takeWhile([1, 2, 4, 6], (n) => n % 2 === 0),
            [],
        );
    });

    it("should return all elements when the predicate is always true", () => {
        assert.deepStrictEqual(
            takeWhile([2, 4, 6, 8], (n) => n % 2 === 0),
            [2, 4, 6, 8],
        );
    });

    it("should return an empty array for empty input", () => {
        assert.deepStrictEqual(
            takeWhile([], (n) => n > 0),
            [],
        );
    });

    it("should stop checking the predicate after the first failure", () => {
        let count = 0;

        takeWhile([2, 4, 1, 6, 8], (n) => {
            count++;
            return n % 2 === 0;
        });

        assert.strictEqual(count, 3);
    });

    it("should preserve the original array", () => {
        const numbers = [2, 4, 1, 6];

        takeWhile(numbers, (n) => n % 2 === 0);

        assert.deepStrictEqual(numbers, [2, 4, 1, 6]);
    });
});
