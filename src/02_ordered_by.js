const orderBy = function (items, selectValue, direction = "asc") {
    return items.toSorted((a, b) => {
        return direction === "desc"
            ? selectValue(b) - selectValue(a)
            : selectValue(a) - selectValue(b);
    });
};

module.exports = { orderBy };
