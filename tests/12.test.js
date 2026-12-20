const assert = require("assert");
const { describe, it } = require("node:test");
const { distinct } = require("../src/12_distinct");

describe("distinct", () => {
    it("should remove duplicate values", () => {
        assert.deepStrictEqual(distinct([3, 1, 3, 2, 1]), [3, 1, 2]);
    });

    it("should return an empty array for empty input", () => {
        assert.deepStrictEqual(distinct([]), []);
    });

    it("should preserve all values when there are no duplicates", () => {
        assert.deepStrictEqual(distinct([1, 2, 3, 4]), [1, 2, 3, 4]);
    });

    it("should return only one occurrence of repeated values", () => {
        assert.deepStrictEqual(distinct([5, 5, 5, 5]), [5]);
    });

    it("should preserve the original order", () => {
        assert.deepStrictEqual(distinct([4, 2, 3, 4, 2, 1]), [4, 2, 3, 1]);
    });

    it("should handle mixed data types", () => {
        assert.deepStrictEqual(
            distinct([1, "hello", true, 1, "hello", false]),
            [1, "hello", true, false],
        );
    });

    it("should preserve falsy values", () => {
        assert.deepStrictEqual(distinct([0, false, "", null, 0, false, null]), [
            0,
            false,
            "",
            null,
        ]);
    });

    it("should preserve the original array", () => {
        const items = [1, 2, 1, 3];

        distinct(items);

        assert.deepStrictEqual(items, [1, 2, 1, 3]);
    });
});
