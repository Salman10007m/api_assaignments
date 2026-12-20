const assert = require("assert");
const { describe, it } = require("node:test");
const { pick } = require("../src/07_pick");

describe("pick", () => {
    it("should return only the requested properties", () => {
        assert.deepStrictEqual(
            pick({ name: "Asha", age: 21, city: "Kochi" }, ["name", "city"]),
            { name: "Asha", city: "Kochi" },
        );
    });

    it("should ignore properties that do not exist", () => {
        assert.deepStrictEqual(
            pick({ name: "Asha", age: 21 }, ["name", "city"]),
            { name: "Asha" },
        );
    });

    it("should preserve zero and false values", () => {
        assert.deepStrictEqual(
            pick({ score: 0, active: false, name: "" }, [
                "score",
                "active",
                "name",
            ]),
            { score: 0, active: false, name: "" },
        );
    });

    it("should return an empty object when no keys are requested", () => {
        assert.deepStrictEqual(pick({ name: "Asha", age: 21 }, []), {});
    });

    it("should return an empty object when none of the keys exist", () => {
        assert.deepStrictEqual(pick({ name: "Asha" }, ["age", "city"]), {});
    });

    it("should handle an empty object", () => {
        assert.deepStrictEqual(pick({}, ["name", "age"]), {});
    });
});
