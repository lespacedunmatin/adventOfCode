const fs = require('fs')

function treatData(data) {
    const lines = data.split('\n')
    const itemQty = {}
    const countItems = () => {
        for (const line of lines) {
            if (!itemQty[line]) {
                itemQty[line] = 0
            }

            itemQty[line]++
        }
    }
    const getThreeMostFrequentItems = () => {
        const sortedItems = Object.entries(itemQty).sort((a, b) => b[1] - a[1])
        const topThreeItems = sortedItems.slice(0, 3)
        console.log('Top 3 items:', topThreeItems)
        return topThreeItems
    }

    countItems();
    console.log(getThreeMostFrequentItems().reduce((acc, [itemId, qty]) => acc * itemId, 1))
}

// example data
treatData(`57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`) // expected: 186276

fs.readFile('./data/1.txt', 'utf8', (err, data) => {
    if (err) {
        console.log(err)
        return
    }

    treatData(data); // expected: 145344468
})


