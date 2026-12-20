const { orderBy } = require("../src/02_ordered_by");
const assert = require("node:assert");
const { describe, it } = require("node:test");

describe("orderBy", () => {
    it("should sort in ascending order", () => {
        assert.deepStrictEqual(
            orderBy([5, 2, 8, 1, 4], (n) => n),
            [1, 2, 4, 5, 8],
        );
    });

    it("should sort in descending order", () => {
        assert.deepStrictEqual(
            orderBy([5, 2, 8, 1, 4], (n) => n, "desc"),
            [8, 5, 4, 2, 1],
        );
    });

    it("should sort strings by their length", () => {
        assert.deepStrictEqual(
            orderBy(["apple", "kiwi", "banana"], (word) => word.length),
            ["kiwi", "apple", "banana"],
        );
    });

    it("should preserve original order for equal values", () => {
        assert.deepStrictEqual(
            orderBy(["ant", "cat", "dog"], (word) => word.length),
            ["ant", "cat", "dog"],
        );
    });

    it("should handle an empty array", () => {
        assert.deepStrictEqual(
            orderBy([], (n) => n),
            [],
        );
    });
});
