import chunk from '../src/chunk.js'

describe('chunk', () => {

    describe('null and undefined', () => {
        test('returns empty array for null', () => {
            expect(chunk(null)).toEqual([])
        })
        test('returns empty array for undefined', () => {
            expect(chunk(undefined)).toEqual([])
        })
        test('returns empty array for empty', () => {
            expect(chunk([])).toEqual([])
        })
    })

    describe('arrays', () => {
        test('returns chunked array', () => {
            expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']])
        })
        test('returns chunked array', () => {
            expect(chunk(['a', 'b', 'c', 'd'], 3)).toEqual([['a', 'b', 'c'], ['d']])
        })
        test('returns empty array for size 0', () => {
            expect(chunk(['a', 'b', 'c', 'd'], 0)).toEqual([])
        })
        test('returns 1 chunk for each item in array', () => {
            expect(chunk([3, 'b', 2, 'd'], 1)).toEqual([[3], ['b'], [2], ['d']])
        })
        test('returns the same array nested in a new array', () => {
            expect(chunk([3, 'b', 2, 'd'], 4)).toEqual([[3, 'b', 2, 'd']])
        })

    })

})