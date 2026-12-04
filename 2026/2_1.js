const fs = require('fs')

function treatData(data) {
    const sequence = 'roygbv'
    let distanceParcourue = 0
    let currentColor = 'r'

    for (let i = 0; i < data.length; i++) {
        const nextColor = data[i]
        if (nextColor === currentColor) {
            distanceParcourue = distanceParcourue + 6
        } else {
            const currentIndex = sequence.indexOf(currentColor)
            const nextIndex = sequence.indexOf(nextColor)
            const distance = nextIndex - currentIndex
            const distanceToAdd = distance < 0 ? 6 + distance : distance
            distanceParcourue = distanceParcourue + distanceToAdd
        }

        currentColor = nextColor
    }
    console.log(distanceParcourue)
}

// example data
treatData(`obbvb`) // expected: 16
treatData(`roygbv`) // expected: 11
treatData(`vbgyor`) // expected: 30
treatData(`vvvvvv`) // expected: 35

fs.readFile('./data/2.txt', 'utf8', (err, data) => {
    if (err) {
        console.log(err)
        return
    }

    treatData(data.split('\n')[0]) // expected: 3529
})

