const pick = function (object, keys) {
    return keys.reduce((acc, value) => {
        if (Object.hasOwn(object, value)) {
            return { ...acc, [value]: object[value] };
        }
        return acc;
    }, {});
};

module.exports = { pick };
