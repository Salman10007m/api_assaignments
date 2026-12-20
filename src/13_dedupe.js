const dedupe = (items) => {
    return items.reduce((acc, value) => {
        return acc.at(-1) !== value ? acc.concat([value]) : acc;
    }, []);
};

module.exports = { dedupe };
