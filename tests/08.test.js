const assert = require("assert");
const { describe, it } = require("node:test");
const { chunk } = require("../src/08_chunk");

describe("chunk", () => {
    it("should divide an array into chunks of the given size", () => {
        assert.deepStrictEqual(chunk([1, 2, 3, 4, 5, 6], 2), [
            [1, 2],
            [3, 4],
            [5, 6],
        ]);
    });

    it("should create a final smaller chunk when elements are left over", () => {
        assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 2), [
            [1, 2],
            [3, 4],
            [5],
        ]);
    });

    it("should return individual chunks when size is one", () => {
        assert.deepStrictEqual(chunk([1, 2, 3], 1), [[1], [2], [3]]);
    });

    it("should return the entire array as one chunk when size exceeds array length", () => {
        assert.deepStrictEqual(chunk([1, 2, 3], 5), [[1, 2, 3]]);
    });

    it("should return an empty array for empty input", () => {
        assert.deepStrictEqual(chunk([], 2), []);
    });

    it("should handle an array whose length is exactly divisible by size", () => {
        assert.deepStrictEqual(chunk([1, 2, 3, 4], 2), [
            [1, 2],
            [3, 4],
        ]);
    });

    it("should work with strings", () => {
        assert.deepStrictEqual(chunk(["a", "b", "c", "d", "e"], 2), [
            ["a", "b"],
            ["c", "d"],
            ["e"],
        ]);
    });
});
