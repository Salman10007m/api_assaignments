const takeWhile = (items, predicate) => {
    let breaked = false;
    return items.reduce((acc, value) => {
        if (!breaked && predicate(value)) {
            return acc.concat([value]);
        }
        breaked = true;
        return [...acc];
    }, []);
};

module.exports = { takeWhile };
