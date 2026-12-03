import get from '../src/get.js'

describe('get', () => {

    describe('null and undefined', () => {
        test('returns undefined for null', () => {
            expect(get()).toBe(undefined)
        })
        test('returns undefined for undefined', () => {
            expect(get(undefined, undefined, undefined)).toBe(undefined)
        })
    })

    describe('get object', () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }] }
        test('returns 3', () => {
            expect(get(object, 'a[0].b.c')).toEqual(3)
        })
        test('returns undefined', () => {
            expect(get(object, 'a[1].b.c')).toEqual(undefined)
        })
        test('returns default', () => {
            expect(get(object, 'a[1].b.c', "default")).toEqual("default")
        })
        test('returns 3', () => {
            expect(get(object, ['a', '0', 'b', 'c'])).toEqual(3)
        })
        test('returns default', () => {
            expect(get(object, 'a.b.c', 'default')).toEqual('default')
        })
    })

})