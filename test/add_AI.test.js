import add from '../src/add.js'

describe('add', () => {
  describe('function shape', () => {
    it('is a function', () => {
      expect(add).toBeFunction()
    })

    it('declares two parameters', () => {
      expect(add).toHaveLength(2)
    })
  })

  describe('adding numbers', () => {
    it('matches the documented example', () => {
      expect(add(6, 4)).toBeNumber().toBe(10)
    })

    it.each([
      [1, 2, 3],
      [0, 0, 0],
      [5, 0, 5],
      [0, 5, 5],
      [-6, -4, -10],
      [-6, 4, -2],
      [6, -4, 2],
      [10, -10, 0],
      [1.5, 2.25, 3.75],
      [-1.5, 0.5, -1],
      [1e10, 1e10, 2e10],
      [0xff, 0b1, 256],
    ])('add(%p, %p) === %p', (augend, addend, expected) => {
      expect(add(augend, addend)).toBeNumber().toBe(expected)
    })

    it('keeps normal floating-point behaviour (no rounding)', () => {
      expect(add(0.1, 0.2)).not.toBe(0.3)
      expect(add(0.1, 0.2)).toBeCloseTo(0.3, 15)
    })

    it('handles values at the edge of safe integers', () => {
      expect(add(Number.MAX_SAFE_INTEGER, 0)).toBe(Number.MAX_SAFE_INTEGER)
      expect(add(Number.MAX_SAFE_INTEGER - 1, 1)).toBe(Number.MAX_SAFE_INTEGER)
      expect(add(Number.MIN_SAFE_INTEGER, -1)).toBe(Number.MIN_SAFE_INTEGER - 1)
    })

    it('overflows to Infinity like the + operator', () => {
      expect(add(Number.MAX_VALUE, Number.MAX_VALUE)).toBe(Infinity)
      expect(add(-Number.MAX_VALUE, -Number.MAX_VALUE)).toBe(-Infinity)
    })

    it('handles the smallest positive value', () => {
      expect(add(Number.MIN_VALUE, 0)).toBe(Number.MIN_VALUE)
      expect(add(Number.MIN_VALUE, Number.MIN_VALUE)).toBe(2 * Number.MIN_VALUE)
    })
  })

  describe('special numeric values', () => {
    it('handles Infinity', () => {
      expect(add(Infinity, 1)).toBe(Infinity)
      expect(add(1, Infinity)).toBe(Infinity)
      expect(add(Infinity, Infinity)).toBe(Infinity)
      expect(add(-Infinity, -Infinity)).toBe(-Infinity)
      expect(add(-Infinity, 1)).toBe(-Infinity)
    })

    it('returns NaN for Infinity + -Infinity', () => {
      expect(add(Infinity, -Infinity)).toBeNaN()
      expect(add(-Infinity, Infinity)).toBeNaN()
    })

    it('propagates NaN', () => {
      expect(add(NaN, 1)).toBeNaN()
      expect(add(1, NaN)).toBeNaN()
      expect(add(NaN, NaN)).toBeNaN()
      expect(add(NaN, Infinity)).toBeNaN()
    })

    it('follows IEEE 754 rules for signed zeros', () => {
      // toBe uses Object.is, so it tells -0 and +0 apart
      expect(add(-0, -0)).toBe(-0)
      expect(add(-0, 0)).toBe(0)
      expect(add(0, -0)).toBe(0)
      expect(add(0, 0)).toBe(0)
      expect(add(1, -1)).toBe(0)
    })
  })

  describe('missing arguments', () => {
    it('returns 0 when called with no arguments', () => {
      expect(add()).toBeNumber().toBe(0)
    })

    it('returns 0 when both arguments are undefined', () => {
      expect(add(undefined, undefined)).toBe(0)
    })

    it('returns the augend when the addend is undefined', () => {
      expect(add(6)).toBe(6)
      expect(add(6, undefined)).toBe(6)
      expect(add(-0, undefined)).toBe(-0)
      expect(add(NaN)).toBeNaN()
    })

    it('returns the addend when the augend is undefined', () => {
      expect(add(undefined, 4)).toBe(4)
      expect(add(undefined, -0)).toBe(-0)
      expect(add(undefined, NaN)).toBeNaN()
    })

    it('returns the lone defined argument as-is, without converting it', () => {
      const obj = { valueOf: () => 1 }
      const arr = [1, 2]

      expect(add('6')).toBeString().toBe('6')
      expect(add(undefined, '4')).toBeString().toBe('4')
      expect(add(null)).toBeNull()
      expect(add(undefined, null)).toBeNull()
      expect(add(true)).toBeTrue()
      expect(add(obj)).toBe(obj)
      expect(add(undefined, arr)).toBe(arr)
    })

    it('treats an explicit undefined differently from null', () => {
      expect(add(5, undefined)).toBe(5)
      expect(add(5, null)).toBe(5)
      expect(add(undefined, undefined)).toBe(0)
      expect(add(null, null)).toBe(0)
      expect(add(null, undefined)).toBeNull()
    })
  })

  describe('string operands', () => {
    it('joins two numeric strings instead of adding them', () => {
      expect(add('6', '4')).toBeString().toBe('64')
    })

    it('joins when only one operand is a string', () => {
      expect(add('6', 4)).toBeString().toBe('64')
      expect(add(6, '4')).toBeString().toBe('64')
    })

    it('joins non-numeric strings', () => {
      expect(add('a', 'b')).toBe('ab')
      expect(add('foo', 1)).toBe('foo1')
    })

    it('handles empty strings', () => {
      expect(add('', '')).toBeString().toBe('')
      expect(add('', 1)).toBe('1')
      expect(add(1, '')).toBe('1')
      expect(add('', 0)).toBe('0')
    })

    it('keeps the sign of -0 when turning it into a string', () => {
      expect(add(-0, '')).toBe('-0')
      expect(add('', -0)).toBe('-0')
      expect(add('x', -0)).toBe('x-0')
      expect(add(0, 'x')).toBe('0x')
    })

    it('turns special numbers into strings', () => {
      expect(add(NaN, 'x')).toBe('NaNx')
      expect(add(Infinity, '')).toBe('Infinity')
      expect(add('', -Infinity)).toBe('-Infinity')
    })

    it('turns null, booleans and objects into strings', () => {
      expect(add(null, 'a')).toBe('nulla')
      expect(add('a', true)).toBe('atrue')
      expect(add(false, 'a')).toBe('falsea')
      expect(add({}, '')).toBe('[object Object]')
      expect(add('', { toString: () => 'custom' })).toBe('custom')
    })

    it('turns arrays into strings element by element', () => {
      expect(add([1, 2], 'a')).toBe('1,2a')
      expect(add('a', [])).toBe('a')
      expect(add([1, [2, 3]], '')).toBe('1,2,3')
      expect(add([-0], '')).toBe('-0')
      expect(add(['a', 'b'], 'c')).toBe('a,bc')
    })

    it('turns symbols into strings without throwing', () => {
      // native `'' + Symbol()` throws a TypeError
      expect(() => add(Symbol('s'), '')).not.toThrow()
      expect(add(Symbol('s'), '')).toBe('Symbol(s)')
      expect(add('x', Symbol('y'))).toBe('xSymbol(y)')
      expect(add([Symbol('a')], '')).toBe('Symbol(a)')
    })

    it('does not trim or parse whitespace', () => {
      expect(add(' 1 ', 1)).toBe(' 1 1')
    })

    it('handles String objects as non-strings (converts them to numbers)', () => {
      // typeof new String() is 'object', so the number path is used
      expect(add(new String('2'), 3)).toBeNumber().toBe(5)
    })
  })

  describe('converting non-number values to numbers', () => {
    it('treats null as 0', () => {
      expect(add(null, 1)).toBe(1)
      expect(add(1, null)).toBe(1)
      expect(add(null, null)).toBe(0)
    })

    it('treats booleans as 1 and 0', () => {
      expect(add(true, true)).toBe(2)
      expect(add(true, false)).toBe(1)
      expect(add(false, false)).toBe(0)
      expect(add(true, 1)).toBe(2)
    })

    it('converts arrays to numbers', () => {
      expect(add([], [])).toBe(0)
      expect(add([1], [2])).toBe(3)
      expect(add([1], 1)).toBe(2)
      expect(add([1, 2], 1)).toBeNaN()
    })

    it('uses valueOf on objects', () => {
      const five = { valueOf: () => 5 }
      expect(add(five, 1)).toBe(6)
      expect(add(five, five)).toBe(10)
    })

    it('returns NaN for plain objects', () => {
      expect(add({}, 1)).toBeNaN()
      expect(add(1, {})).toBeNaN()
    })

    it('converts Date objects to their timestamps', () => {
      const date = new Date(1000)
      expect(add(date, 1)).toBe(1001)
    })

    it('converts Number objects', () => {
      expect(add(new Number(2), new Number(3))).toBe(5)
    })

    it('returns NaN for symbols instead of throwing', () => {
      // native `Symbol() + 1` throws a TypeError
      expect(() => add(Symbol('a'), 1)).not.toThrow()
      expect(add(Symbol('a'), 1)).toBeNaN()
      expect(add(1, Symbol('b'))).toBeNaN()
      expect(add(Symbol('a'), Symbol('b'))).toBeNaN()
    })

    it('returns NaN for functions', () => {
      expect(add(() => 1, 1)).toBeNaN()
    })

    it('throws for BigInt values, which cannot be converted with unary +', () => {
      expect(() => add(1n, 1n)).toThrow(TypeError)
      expect(() => add(1n, 1)).toThrow(TypeError)
    })

    it('calls valueOf exactly once on each operand', () => {
      let aCalls = 0
      let bCalls = 0
      const a = { valueOf: () => (aCalls++, 2) }
      const b = { valueOf: () => (bCalls++, 3) }

      expect(add(a, b)).toBe(5)
      expect(aCalls).toBe(1)
      expect(bCalls).toBe(1)
    })

    it('lets errors from valueOf propagate', () => {
      const bad = {
        valueOf() {
          throw new Error('boom')
        },
      }
      expect(() => add(bad, 1)).toThrow('boom')
    })
  })

  describe('algebraic properties', () => {
    const numbers = [0, 1, -1, 2.5, -7.25, 100, 1e6, Number.MAX_SAFE_INTEGER]

    it('is commutative for numbers', () => {
      numbers.forEach((a) => {
        numbers.forEach((b) => {
          expect(add(a, b)).toBe(add(b, a))
        })
      })
    })

    it('has 0 as its identity for numbers', () => {
      numbers.forEach((n) => {
        expect(add(n, 0)).toBe(n)
        expect(add(0, n)).toBe(n)
      })
    })

    it('is associative for integers', () => {
      const ints = [0, 1, -3, 42, 1000]
      ints.forEach((a) => {
        ints.forEach((b) => {
          ints.forEach((c) => {
            expect(add(add(a, b), c)).toBe(add(a, add(b, c)))
          })
        })
      })
    })

    it('matches the + operator for numbers', () => {
      numbers.forEach((a) => {
        numbers.forEach((b) => {
          expect(add(a, b)).toBe(a + b)
        })
      })
    })

    it('is not commutative for strings', () => {
      expect(add('a', 'b')).not.toBe(add('b', 'a'))
    })
  })

  describe('use with other functions', () => {
    it('works as a reducer', () => {
      expect([1, 2, 3, 4].reduce(add)).toBe(10)
      expect([1, 2, 3, 4].reduce(add, 0)).toBe(10)
    })

    it('ignores extra arguments', () => {
      expect(add(1, 2, 3)).toBe(3)
      expect(add(1, 2, 3, 4)).toBe(3)
    })

    it('ignores the value of `this`', () => {
      expect(add.call({ x: 100 }, 1, 2)).toBe(3)
      expect(add.apply(null, [1, 2])).toBe(3)
    })

    it('does not change its arguments', () => {
      const arr = [1]
      const obj = { valueOf: () => 1 }
      add(arr, obj)
      expect(arr).toEqual([1])
      expect(obj.valueOf()).toBe(1)
    })

    it('gives the same result on repeated calls', () => {
      const results = Array.from({ length: 5 }, () => add(2, 3))
      expect(results).toSatisfyAll((r) => r === 5)
    })
  })
})