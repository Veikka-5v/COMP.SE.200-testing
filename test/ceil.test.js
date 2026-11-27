import ceil from '../src/ceil.js'

describe('ceil', () => {

    describe('null and non-numbers', () => {
        test('returns true for null', () => {
            expect(ceil(null)).toBe(0)
        })
        test('returns NaN for undefined', () => {
            expect(ceil(undefined)).toBeNaN()
        })
        test('returns NaN for strings', () => {
            expect(ceil("asd")).toBeNaN()
        })
    })

    describe('Rounding', () => {
        test('returns 5 for 4.006', () => {
            expect(ceil(4.006)).toBe(5)
        })
        test('returns 4.006 for 4.006, 5', () => {
            expect(ceil(4.006, 5)).toBe(4.006)
        })
        test('returns 6.01 for 6.004, 2', () => {
            expect(ceil(6.004, 2)).toBe(6.01)
        })
        test('returns 6100 for 6040, -2', () => {
            expect(ceil(6040, -2)).toBe(6100)
        })
        test('returns 7000 for 6040, -3', () => {
            expect(ceil(6040, -3)).toBe(7000)
        })
        test('returns 10000 for 6040, -4', () => {
            expect(ceil(6040, -4)).toBe(10000)
        })
        test('returns -4 for -4.006', () => {
            expect(ceil(-4.006)).toBe(-4)
        })
        test('returns -6.01 for -6.004, 2', () => {
            expect(ceil(-6.004, 2)).toBe(-6)
        })
        test('rounds infinity to infinity', () => {
            expect(ceil(Infinity)).toBe(Infinity)
        })
    })

})