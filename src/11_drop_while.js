const dropWhile = (items, predicate) => {
    let stopped = false;
    return items.reduce((acc, value) => {
        if (!stopped && predicate(value)) {
            return acc;
        }
        stopped = true;
        return acc.concat([value]);
    }, []);
};

module.exports = { dropWhile };
