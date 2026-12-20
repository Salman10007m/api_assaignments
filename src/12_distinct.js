const distinct = (items) => {
    return items.reduce((acc, value) => {
        return !acc.includes(value) ? acc.concat([value]) : acc;
    }, []);
};

module.exports = { distinct };
