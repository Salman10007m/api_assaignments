const assert = require("assert");
const { describe, it } = require("node:test");
const { compact } = require("../src/09_compact");

describe("compact", () => {
    it("should remove falsy values", () => {
        assert.deepStrictEqual(
            compact([0, 1, false, 2, "", 3, null]),
            [1, 2, 3],
        );
    });

    it("should return an empty array when all values are falsy", () => {
        assert.deepStrictEqual(
            compact([0, false, "", null, undefined, NaN]),
            [],
        );
    });

    it("should preserve all truthy values", () => {
        assert.deepStrictEqual(compact([1, "hello", true, [], {}]), [
            1,
            "hello",
            true,
            [],
            {},
        ]);
    });

    it("should return an empty array for empty input", () => {
        assert.deepStrictEqual(compact([]), []);
    });

    it("should preserve negative numbers", () => {
        assert.deepStrictEqual(compact([-1, 0, -5, 10]), [-1, -5, 10]);
    });
});
