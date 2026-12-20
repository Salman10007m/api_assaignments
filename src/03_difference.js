const difference = (items, excludedItems) => {
    return items.reduce((acc, value) => {
        return excludedItems.includes(value) ? acc : acc.concat([value]);
    }, []);
};

module.exports = { difference };
