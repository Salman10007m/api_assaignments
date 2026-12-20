const assert = require("assert");
const { describe, it } = require("node:test");
const { intersection } = require("../src/04_intersection");

describe("intersection", () => {
    it("should return common elements from both arrays", () => {
        assert.deepStrictEqual(
            intersection([1, 2, 3, 4], [3, 4, 5, 6]),
            [3, 4],
        );
    });

    it("should return an empty array when there are no common elements", () => {
        assert.deepStrictEqual(intersection([1, 2, 3], [4, 5, 6]), []);
    });

    it("should return an empty array when the first array is empty", () => {
        assert.deepStrictEqual(intersection([], [1, 2, 3]), []);
    });

    it("should return an empty array when the second array is empty", () => {
        assert.deepStrictEqual(intersection([1, 2, 3], []), []);
    });

    it("should include each common value only once", () => {
        assert.deepStrictEqual(
            intersection([3, 1, 3, 2, 2], [2, 3, 4]),
            [3, 2],
        );
    });

    it("should work with strings", () => {
        assert.deepStrictEqual(
            intersection(["apple", "banana", "orange"], ["orange", "apple"]),
            ["apple", "orange"],
        );
    });
});
