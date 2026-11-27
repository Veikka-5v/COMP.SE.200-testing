import reduce from '../src/reduce.js'

describe('reduce', () => {
  test('sums an array with an initial value', () => {
    expect(reduce([1, 2], (sum, n) => sum + n, 0)).toBe(3)
  })

  test('uses the first element as the initial value when none is given', () => {
    expect(reduce([1, 2, 3], (sum, n) => sum + n)).toBe(6)
  })

  test('sums the values of an object', () => {
    expect(reduce({ a: 1, b: 2 }, (sum, n) => sum + n, 0)).toBe(3)
  })

  test('returns the initial value for an empty array', () => {
    expect(reduce([], (sum, n) => sum + n, 0)).toBe(0)
  })

    test('throws a TypeError when the iteratee is missing', () => {
    expect(() => reduce([1, 2])).toThrow(TypeError)
  })

  test('throws a TypeError when the iteratee is not a function', () => {
    expect(() => reduce([1, 2], 'sum', 0)).toThrow(TypeError)
  })

  test('passes on an error thrown by the iteratee', () => {
    const iteratee = () => { throw new Error('invalid price') }
    expect(() => reduce([1, 2], iteratee, 0)).toThrow('invalid price')
  })
})