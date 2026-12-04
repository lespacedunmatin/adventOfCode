const fs = require('fs')

function treatData(data) {
    const sequence = 'oygbvr'
    let distanceParcourue = 0
    let currentColor = 'r'
    const sortData =  () => {
        return data.split('').sort((a, b) => sequence.indexOf(b) - sequence.indexOf(a)).join('')
    }
    const sortedData = sortData(data)
    console.log(sortedData)

    for (let i = 0; i < sortedData.length; i++) {
        const nextColor = sortedData[i]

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
treatData(`rybryb`) // expected: 32
treatData(`vrvbvg`) // expected: 33
treatData(`groovyyoyo`) // expected: 55
treatData(`roygbvroygbvroygbv`) // expected: 103

fs.readFile('./data/2.txt', 'utf8', (err, data) => {
    if (err) {
        console.log(err)
        return
    }

    treatData(data.split('\n')[0]) // expected: 3529
})

