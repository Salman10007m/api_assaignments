const partitionBy = (items, selectKey) => {
    return items.reduce((acc, value) => {
        const last = acc.flat().at(-1);
        if (acc.length !== 0 && selectKey(last) === selectKey(value)) {
            acc.at(-1).push(value);
            return acc;
        }
        acc.push([value]);
        return acc;
    }, []);
};

module.exports = { partitionBy };
