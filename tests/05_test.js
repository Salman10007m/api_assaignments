const assert = require("assert");
const { describe, it } = require("node:test");
const { drop } = require("../src/05_drop");

describe("drop", () => {
    it("should remove the first n elements", () => {
        assert.deepStrictEqual(drop([1, 2, 3, 4, 5], 2), [3, 4, 5]);
    });

    it("should return the original array when count is zero", () => {
        assert.deepStrictEqual(drop([1, 2, 3], 0), [1, 2, 3]);
    });

    it("should return an empty array when count equals array length", () => {
        assert.deepStrictEqual(drop([1, 2, 3], 3), []);
    });

    it("should return an empty array when count exceeds array length", () => {
        assert.deepStrictEqual(drop([1, 2, 3], 5), []);
    });

    it("should handle an empty array", () => {
        assert.deepStrictEqual(drop([], 2), []);
    });
});
