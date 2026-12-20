const intersection = function (firstItems, secondItems) {
    return firstItems.reduce((acc, value) => {
        return secondItems.includes(value) && !acc.includes(value)
            ? acc.concat([value])
            : acc;
    }, []);
};

module.exports = { intersection };
