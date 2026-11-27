import add from '../src/add.js'

describe('add', () => {

    describe('null and non-numbers', () => {
        test('returns 0 for null', () => {
            expect(add()).toBe(0)
        })
        test('returns 2 for 2 + null', () => {
            expect(add(2)).toBe(2)
        })
        test('returns an error for adding strings', () => {
            expect(add("a", "b")).toBeNaN()
        })
        test('returns an error for adding chars', () => {
            expect(add('a', 'b')).toBeNaN()
        })
        test('returns an error for adding a list and a number', () => {
            expect(add([1,2,3], 4)).toBeNaN()
        })
    })

    describe('Addition', () => {
        test('returns sum of 6 and 4', () => {
            expect(add(6, 4)).toBe(10)
        })
        test('returns sum of 1.5 and 5', () => {
            expect(add(1.5, 5)).toBe(6.5)
        })
        test('returns sum of 1 and infinity', () => {
            expect(add(1, Infinity)).toBe(Infinity)
        })
    })

    describe('Subtraction', () => {
        test('returns 4 - 6', () => {
            expect(add(4, -6)).toBe(-2)
        })
        test('returns 1.5 - 5', () => {
            expect(add(1.5, -5)).toBe(-3.5)
        })
        test('returns sum of 1 and infinity', () => {
            expect(add(1, -Infinity)).toBe(-Infinity)
        })
    })


})