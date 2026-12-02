import divide from '../src/divide.js'

describe('divide', () => {

    describe('null and undefined', () => {
        test('throws an error for null', () => {
            expect(divide(null)).toThrow()
        })
        test('throws an error for empty', () => {
            expect(divide()).toThrow()
        })
        test('throws an error for missing parameter', () => {
            expect(divide(5)).toThrow()
        })
        test('throws an error for undefined', () => {
            expect(divide(undefined)).toThrow()
        })
        test('returns NaN for dividing by 0', () => {
            expect(divide(6, 0)).toBeNaN()
        })
    })

    describe('division', () => {
        test('returns 3', () => {
            expect(divide(6, 2)).toEqual(3)
        })
        test('returns 4', () => {
            expect(divide(2, 0.5)).toEqual(4)
        })
        test('returns 1.5', () => {
            expect(divide(6, 4)).toEqual(1.5)
        })
        test('returns 0', () => {
            expect(divide(0, 4)).toEqual(0)
        })
    })

})