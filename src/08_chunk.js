const chunk = function (items, size) {
    return items.reduce((acc, value) => {
        if (acc.length !== 0 && acc.at(-1).length < size) {
            acc.at(-1).push(value);
            return acc;
        }
        acc.push([value]);
        return acc;
    }, []);
};

module.exports = { chunk };
