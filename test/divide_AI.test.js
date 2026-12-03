import divide from '../src/divide.js'

describe('divide', () => {
  describe('function shape', () => {
    it('is a function', () => {
      expect(divide).toBeFunction()
    })

    it('declares two parameters', () => {
      expect(divide).toHaveLength(2)
    })
  })

  describe('dividing numbers', () => {
    it('matches the documented example', () => {
      expect(divide(6, 4)).toBeNumber().toBe(1.5)
    })

    it.each([
      [10, 2, 5],
      [9, 3, 3],
      [7, 2, 3.5],
      [1, 4, 0.25],
      [2, 1, 2],
      [5, 5, 1],
      [-6, 3, -2],
      [6, -3, -2],
      [-6, -3, 2],
      [7.5, 2.5, 3],
      [1, 0.5, 2],
      [1e10, 1e5, 1e5],
      [0xff, 0b11, 85],
    ])('divide(%p, %p) === %p', (dividend, divisor, expected) => {
      expect(divide(dividend, divisor)).toBeNumber().toBe(expected)
    })

    it('uses the dividend, not just the divisor', () => {
      expect(divide(1, 2)).toBe(0.5)
      expect(divide(3, 2)).toBe(1.5)
      expect(divide(1, 2)).not.toBe(divide(3, 2))
    })

    it('does not equal 1 when dividend and divisor differ', () => {
      expect(divide(8, 2)).not.toBe(1)
      expect(divide(2, 8)).not.toBe(1)
    })

    it('returns 1 when dividend and divisor are equal and non-zero', () => {
      ;[1, -1, 2.5, 1e6, -0.001].forEach((n) => {
        expect(divide(n, n)).toBe(1)
      })
    })

    it('keeps normal floating-point behaviour (no rounding)', () => {
      expect(divide(1, 3)).toBeCloseTo(0.3333333333333333, 15)
      expect(divide(0.3, 0.1)).not.toBe(3)
      expect(divide(0.3, 0.1)).toBeCloseTo(3, 14)
    })

    it('handles very large and very small results', () => {
      expect(divide(Number.MAX_VALUE, 0.5)).toBe(Infinity)
      expect(divide(-Number.MAX_VALUE, 0.5)).toBe(-Infinity)
      expect(divide(Number.MIN_VALUE, 2)).toBe(0)
      expect(divide(Number.MAX_SAFE_INTEGER, 1)).toBe(Number.MAX_SAFE_INTEGER)
    })
  })

  describe('dividing by zero and special values', () => {
    it('returns Infinity with the right sign when dividing by zero', () => {
      expect(divide(1, 0)).toBe(Infinity)
      expect(divide(-1, 0)).toBe(-Infinity)
      expect(divide(1, -0)).toBe(-Infinity)
      expect(divide(-1, -0)).toBe(Infinity)
    })

    it('returns NaN for 0 / 0', () => {
      expect(divide(0, 0)).toBeNaN()
      expect(divide(-0, 0)).toBeNaN()
      expect(divide(0, -0)).toBeNaN()
    })

    it('returns a signed zero when the dividend is zero', () => {
      // toBe uses Object.is, so it tells -0 and +0 apart
      expect(divide(0, 5)).toBe(0)
      expect(divide(-0, 5)).toBe(-0)
      expect(divide(0, -5)).toBe(-0)
      expect(divide(-0, -5)).toBe(0)
    })

    it('handles Infinity', () => {
      expect(divide(Infinity, 2)).toBe(Infinity)
      expect(divide(-Infinity, 2)).toBe(-Infinity)
      expect(divide(Infinity, -2)).toBe(-Infinity)
      expect(divide(Infinity, 0)).toBe(Infinity)
      expect(divide(1, Infinity)).toBe(0)
      expect(divide(1, -Infinity)).toBe(-0)
      expect(divide(-1, Infinity)).toBe(-0)
    })

    it('returns NaN for Infinity / Infinity', () => {
      expect(divide(Infinity, Infinity)).toBeNaN()
      expect(divide(-Infinity, Infinity)).toBeNaN()
    })

    it('propagates NaN', () => {
      expect(divide(NaN, 1)).toBeNaN()
      expect(divide(1, NaN)).toBeNaN()
      expect(divide(NaN, NaN)).toBeNaN()
      expect(divide(NaN, 0)).toBeNaN()
    })
  })

  describe('missing arguments', () => {
    it('returns 1 when called with no arguments', () => {
      expect(divide()).toBeNumber().toBe(1)
    })

    it('returns 1 when both arguments are undefined', () => {
      expect(divide(undefined, undefined)).toBe(1)
    })

    it('returns the dividend when the divisor is undefined', () => {
      expect(divide(6)).toBe(6)
      expect(divide(6, undefined)).toBe(6)
      expect(divide(0)).toBe(0)
      expect(divide(-0)).toBe(-0)
      expect(divide(NaN)).toBeNaN()
    })

    it('returns the divisor itself (not its reciprocal) when the dividend is undefined', () => {
      expect(divide(undefined, 4)).toBe(4)
      expect(divide(undefined, 4)).not.toBe(0.25)
      expect(divide(undefined, 0)).toBe(0)
      expect(divide(undefined, -0)).toBe(-0)
    })

    it('returns the lone defined argument as-is, without converting it', () => {
      const obj = { valueOf: () => 2 }
      const arr = [6]

      expect(divide('6')).toBeString().toBe('6')
      expect(divide(undefined, '4')).toBeString().toBe('4')
      expect(divide(null)).toBeNull()
      expect(divide(undefined, null)).toBeNull()
      expect(divide(false)).toBeFalse()
      expect(divide(obj)).toBe(obj)
      expect(divide(undefined, arr)).toBe(arr)
    })

    it('treats an explicit undefined differently from null', () => {
      expect(divide(6, undefined)).toBe(6)
      expect(divide(6, null)).toBe(Infinity)
      expect(divide(undefined, undefined)).toBe(1)
      expect(divide(null, null)).toBeNaN()
      expect(divide(null, undefined)).toBeNull()
    })
  })

  describe('string operands', () => {
    // Strings take the string path in createMathOperation, but `/` then
    // turns them back into numbers, so the result is still a number.
    it('divides numeric strings and returns a number', () => {
      expect(divide('6', '4')).toBeNumber().toBe(1.5)
    })

    it('divides when only one operand is a string', () => {
      expect(divide('6', 4)).toBeNumber().toBe(1.5)
      expect(divide(6, '4')).toBeNumber().toBe(1.5)
    })

    it('returns NaN for non-numeric strings', () => {
      expect(divide('a', 2)).toBeNaN()
      expect(divide(2, 'b')).toBeNaN()
      expect(divide('a', 'b')).toBeNaN()
    })

    it('treats empty and whitespace-only strings as 0', () => {
      expect(divide('', 1)).toBe(0)
      expect(divide(' ', 1)).toBe(0)
      expect(divide(1, '')).toBe(Infinity)
      expect(divide('', '')).toBeNaN()
    })

    it('accepts strings with surrounding whitespace and other number formats', () => {
      expect(divide(' 6 ', '2')).toBe(3)
      expect(divide('0x10', '2')).toBe(8)
      expect(divide('1e3', '10')).toBe(100)
      expect(divide('Infinity', '1')).toBe(Infinity)
    })

    it('keeps the sign of -0 when the other operand is a string', () => {
      expect(divide(-0, '1')).toBe(-0)
      expect(divide('1', -0)).toBe(-Infinity)
    })

    it('turns null and booleans into strings first, which gives NaN', () => {
      // 'null' and 'true' are not numeric strings, unlike null and true
      expect(divide(null, '1')).toBeNaN()
      expect(divide('1', true)).toBeNaN()
      expect(divide(false, '1')).toBeNaN()
    })

    it('turns arrays into strings first', () => {
      expect(divide([6], '2')).toBe(3)
      expect(divide('6', [2])).toBe(3)
      expect(divide([6, 2], '2')).toBeNaN()
      expect(divide('1', [])).toBe(Infinity)
    })

    it('turns symbols into strings without throwing', () => {
      // native `Symbol() / '1'` throws a TypeError
      expect(() => divide(Symbol('s'), '1')).not.toThrow()
      expect(divide(Symbol('s'), '1')).toBeNaN()
      expect(divide('1', Symbol('s'))).toBeNaN()
    })

    it('handles String objects as non-strings (converts them to numbers)', () => {
      expect(divide(new String('6'), 3)).toBeNumber().toBe(2)
    })
  })

  describe('converting non-number values to numbers', () => {
    it('treats null as 0', () => {
      expect(divide(null, 5)).toBe(0)
      expect(divide(5, null)).toBe(Infinity)
    })

    it('treats booleans as 1 and 0', () => {
      expect(divide(true, true)).toBe(1)
      expect(divide(false, true)).toBe(0)
      expect(divide(true, false)).toBe(Infinity)
      expect(divide(false, false)).toBeNaN()
    })

    it('converts arrays to numbers', () => {
      expect(divide([6], [2])).toBe(3)
      expect(divide([], [1])).toBe(0)
      expect(divide([6, 2], 2)).toBeNaN()
    })

    it('uses valueOf on objects', () => {
      const six = { valueOf: () => 6 }
      const two = { valueOf: () => 2 }
      expect(divide(six, two)).toBe(3)
      expect(divide(six, 4)).toBe(1.5)
    })

    it('returns NaN for plain objects and functions', () => {
      expect(divide({}, 1)).toBeNaN()
      expect(divide(1, {})).toBeNaN()
      expect(divide(() => 1, 1)).toBeNaN()
    })

    it('converts Date objects to their timestamps', () => {
      expect(divide(new Date(1000), 10)).toBe(100)
    })

    it('converts Number objects', () => {
      expect(divide(new Number(9), new Number(3))).toBe(3)
    })

    it('returns NaN for symbols instead of throwing', () => {
      // native `Symbol() / 1` throws a TypeError
      expect(() => divide(Symbol('a'), 1)).not.toThrow()
      expect(divide(Symbol('a'), 1)).toBeNaN()
      expect(divide(1, Symbol('b'))).toBeNaN()
    })

    it('throws for BigInt values, which cannot be converted with unary +', () => {
      expect(() => divide(6n, 2n)).toThrow(TypeError)
      expect(() => divide(6n, 2)).toThrow(TypeError)
    })

    it('calls valueOf exactly once on each operand', () => {
      let aCalls = 0
      let bCalls = 0
      const a = { valueOf: () => (aCalls++, 6) }
      const b = { valueOf: () => (bCalls++, 3) }

      expect(divide(a, b)).toBe(2)
      expect(aCalls).toBe(1)
      expect(bCalls).toBe(1)
    })

    it('lets errors from valueOf propagate', () => {
      const bad = {
        valueOf() {
          throw new Error('boom')
        },
      }
      expect(() => divide(bad, 1)).toThrow('boom')
      expect(() => divide(1, bad)).toThrow('boom')
    })
  })

  describe('algebraic properties', () => {
    const numbers = [1, -1, 2, 0.5, -7.25, 100, 1e6]

    it('matches the / operator for numbers', () => {
      ;[0, ...numbers].forEach((a) => {
        numbers.forEach((b) => {
          expect(divide(a, b)).toBe(a / b)
        })
      })
    })

    it('has 1 as its right identity', () => {
      ;[0, ...numbers].forEach((n) => {
        expect(divide(n, 1)).toBe(n)
      })
    })

    it('is not commutative', () => {
      expect(divide(6, 3)).toBe(2)
      expect(divide(3, 6)).toBe(0.5)
    })

    it('is not associative', () => {
      expect(divide(divide(8, 4), 2)).toBe(1)
      expect(divide(8, divide(4, 2))).toBe(4)
    })

    it('reverses multiplication', () => {
      numbers.forEach((a) => {
        numbers.forEach((b) => {
          // toBeCloseTo's tolerance is absolute, so keep it loose enough for 1e6
          expect(divide(a, b) * b).toBeCloseTo(a, 6)
        })
      })
    })

    it('flips the sign when either operand is negated', () => {
      numbers.forEach((a) => {
        numbers.forEach((b) => {
          expect(divide(-a, b)).toBe(-divide(a, b))
          expect(divide(a, -b)).toBe(-divide(a, b))
        })
      })
    })
  })

  describe('use with other functions', () => {
    it('works as a reducer, dividing left to right', () => {
      expect([100, 2, 5].reduce(divide)).toBe(10)
      expect([1, 2, 4].reduce(divide, 64)).toBe(8)
    })

    it('ignores extra arguments', () => {
      expect(divide(6, 2, 3)).toBe(3)
      expect(divide(6, 2, 0)).toBe(3)
    })

    it('ignores the value of `this`', () => {
      expect(divide.call({ x: 100 }, 6, 2)).toBe(3)
      expect(divide.apply(null, [6, 2])).toBe(3)
    })

    it('does not change its arguments', () => {
      const arr = [6]
      const obj = { valueOf: () => 2 }
      divide(arr, obj)
      expect(arr).toEqual([6])
      expect(obj.valueOf()).toBe(2)
    })

    it('gives the same result on repeated calls', () => {
      const results = Array.from({ length: 5 }, () => divide(6, 4))
      expect(results).toSatisfyAll((r) => r === 1.5)
    })
  })
})
