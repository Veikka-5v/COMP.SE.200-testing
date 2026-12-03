import eq from '../src/eq.js'

describe('eq', () => {

    describe('null and undefined', () => {
        test('returns true for null', () => {
            expect(eq()).toBe(true)
        })
        test('returns true for undefined', () => {
            expect(eq(undefined)).toBe(true)
        })
    })

    describe('arrays', () => {
        const arr1 = []
        const arr2 = []
        test('returns true for same array', () => {
            expect(eq(arr1, arr1)).toBe(true)
        })
        test('returns false for different arrays that have the same values', () => {
            expect(eq(arr1, arr2)).toBe(false)
        })
    })

    describe('objects', () => {
        const object = { 'a': 1 }
        const other = { 'a': 1 }
        test('returns true for same object', () => {
            expect(eq(object, object)).toBe(true)
        })
        test('returns false for two objects with same values', () => {
            expect(eq(object, other)).toBe(false)
        })
    })

    describe('booleans', () => {
        test('returns true for true', () => {
            expect(eq(true, true)).toBe(true)
        })
        test('returns true for false', () => {
            expect(eq(false, false)).toBe(true)
        })
    })

    describe('numbers', () => {
        test('returns true for 0', () => {
            expect(eq(0, 0)).toBe(true)
        })
        test('returns true for NaN', () => {
            expect(eq(NaN, NaN)).toBe(true)
        })
        test('returns true for a non-zero number', () => {
            expect(eq(42, 42)).toBe(true)
        })
        test('returns false for unequivalent numbers', () => {
            expect(eq(42, 12)).toBe(false)
        })
    })

    describe('strings', () => {
        test('returns true for an empty string', () => {
            expect(eq('', '')).toBe(true)
        })
        test('returns true for non-empty strings', () => {
            expect(eq('hello', 'hello')).toBe(true)
        })
        test('returns false for unequivalent strings', () => {
            expect(eq('hello', 'helloo')).toBe(false)
        })
    })

    describe('maps', () => {
        let map1 = new Map()
        let map2 = new Map()
        test('returns true for an empty map', () => {
            expect(eq(map1, map1)).toBe(true)
        })
        test('returns false for an empty map', () => {
            expect(eq(map1, map2)).toBe(false)
        })
    })

})