const { partitionBy } = require("../src/01_partition_by");
const assert = require("node:assert");
const { describe, it } = require("node:test");

describe("partitionBy", () => {
    it("should return an empty array for an empty input", () => {
        assert.deepStrictEqual(
            partitionBy([], (n) => n),
            [],
        );
    });

    it("should group consecutive elements with the same key", () => {
        assert.deepStrictEqual(
            partitionBy([1, 3, 2, 4, 5], (n) => n % 2),
            [[1, 3], [2, 4], [5]],
        );
    });

    it("should create separate groups when keys change", () => {
        assert.deepStrictEqual(
            partitionBy([1, 2, 3, 4], (n) => n),
            [[1], [2], [3], [4]],
        );
    });

    it("should keep all elements in one group when keys are equal", () => {
        assert.deepStrictEqual(
            partitionBy([2, 4, 6, 8], (n) => n % 2),
            [[2, 4, 6, 8]],
        );
    });

    it("should handle repeated consecutive elements", () => {
        assert.deepStrictEqual(
            partitionBy([1, 1, 2, 2, 3, 3], (n) => n),
            [
                [1, 1],
                [2, 2],
                [3, 3],
            ],
        );
    });

    it("should not group non-consecutive elements with the same key", () => {
        assert.deepStrictEqual(
            partitionBy([1, 2, 1], (n) => n),
            [[1], [2], [1]],
        );
    });
});
