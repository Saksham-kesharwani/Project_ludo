export const getDivCenter = (el) => {
    const rect = el.getBoundingClientRect();
    return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
    };
};

export const getDivBottomCenter = (el) => {
    const rect = el.getBoundingClientRect();
    return {
        x: rect.left + rect.width / 2,
        y: rect.bottom
    };
}

export const delay = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export const groupTokensByCell = (tokenPos) => {
    const map = {};

    for (const color in tokenPos) {
        tokenPos[color].forEach((cell, i) => {
            if (cell != null) {
                if (!map[cell]) map[cell] = {};
                if (!map[cell][color]) map[cell][color] = [];
                map[cell][color].push({ tokenId: i });
            }
        });
    }

    return map;
}