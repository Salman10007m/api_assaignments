const assert = require("assert");
const { describe, it } = require("node:test");
const { take } = require("../src/06_take");

describe("take", () => {
    it("should take the first n elements", () => {
        assert.deepStrictEqual(take([1, 2, 3, 4, 5], 3), [1, 2, 3]);
    });

    it("should return an empty array when count is zero", () => {
        assert.deepStrictEqual(take([1, 2, 3], 0), []);
    });

    it("should return all elements when count equals array length", () => {
        assert.deepStrictEqual(take([1, 2, 3], 3), [1, 2, 3]);
    });

    it("should return all elements when count exceeds array length", () => {
        assert.deepStrictEqual(take([1, 2, 3], 5), [1, 2, 3]);
    });

    it("should handle an empty array", () => {
        assert.deepStrictEqual(take([], 2), []);
    });
});
