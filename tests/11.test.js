const assert = require("assert");
const { describe, it } = require("node:test");
const { dropWhile } = require("../src/11_drop_while");

describe("dropWhile", () => {
    it("should drop elements while the predicate is true", () => {
        assert.deepStrictEqual(
            dropWhile([2, 4, 6, 1, 8, 10], (n) => n % 2 === 0),
            [1, 8, 10],
        );
    });

    it("should return all elements when the first element fails", () => {
        assert.deepStrictEqual(
            dropWhile([1, 2, 4, 6], (n) => n % 2 === 0),
            [1, 2, 4, 6],
        );
    });

    it("should return an empty array when the predicate is always true", () => {
        assert.deepStrictEqual(
            dropWhile([2, 4, 6, 8], (n) => n % 2 === 0),
            [],
        );
    });

    it("should return an empty array for empty input", () => {
        assert.deepStrictEqual(
            dropWhile([], (n) => n > 0),
            [],
        );
    });

    it("should stop checking the predicate after the first failure", () => {
        let count = 0;

        dropWhile([2, 4, 1, 6, 8], (n) => {
            count++;
            return n % 2 === 0;
        });

        assert.strictEqual(count, 3);
    });

    it("should preserve the original array", () => {
        const numbers = [2, 4, 6, 1, 8];

        dropWhile(numbers, (n) => n % 2 === 0);

        assert.deepStrictEqual(numbers, [2, 4, 6, 1, 8]);
    });
});
