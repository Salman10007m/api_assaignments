const assert = require("assert");
const { describe, it } = require("node:test");
const { dedupe } = require("../src/13_dedupe");

describe("dedup", () => {
    it("should remove consecutive duplicate values", () => {
        assert.deepStrictEqual(dedupe([1, 1, 2, 2, 3, 3]), [1, 2, 3]);
    });

    it("should preserve non-consecutive duplicates", () => {
        assert.deepStrictEqual(dedupe([1, 2, 1, 3, 2]), [1, 2, 1, 3, 2]);
    });

    it("should return an empty array for empty input", () => {
        assert.deepStrictEqual(dedupe([]), []);
    });

    it("should return the same values when there are no consecutive duplicates", () => {
        assert.deepStrictEqual(dedupe([1, 2, 3, 4]), [1, 2, 3, 4]);
    });

    it("should handle multiple consecutive occurrences", () => {
        assert.deepStrictEqual(dedupe([1, 1, 1, 2, 2, 3, 3, 3]), [1, 2, 3]);
    });

    it("should preserve the original array", () => {
        const items = [1, 1, 2, 2, 3];

        dedupe(items);

        assert.deepStrictEqual(items, [1, 1, 2, 2, 3]);
    });
});
