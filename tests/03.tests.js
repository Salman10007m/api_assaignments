const assert = require("node:assert");
const { describe, it } = require("node:test");
const { difference } = require("../src/03_difference");

describe("difference", () => {
    it("should exclude matching elements", () => {
        assert.deepStrictEqual(difference([1, 2, 3, 4, 5], [2, 4]), [1, 3, 5]);
    });

    it("should return the original elements when nothing is excluded", () => {
        assert.deepStrictEqual(difference([1, 2, 3], []), [1, 2, 3]);
    });

    it("should return an empty array when all elements are excluded", () => {
        assert.deepStrictEqual(difference([1, 2, 3], [1, 2, 3]), []);
    });

    it("should handle an empty input array", () => {
        assert.deepStrictEqual(difference([], [1, 2, 3]), []);
    });

    it("should preserve duplicate elements", () => {
        assert.deepStrictEqual(difference([1, 2, 2, 3, 3], [3]), [1, 2, 2]);
    });

    it("should exclude all occurrences of an excluded value", () => {
        assert.deepStrictEqual(difference([1, 2, 2, 3], [2]), [1, 3]);
    });

    it("should work with strings", () => {
        assert.deepStrictEqual(
            difference(["apple", "banana", "orange"], ["banana"]),
            ["apple", "orange"],
        );
    });
});
