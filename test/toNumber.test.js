import toNumber from '../src/toNumber.js'

describe('toNumber', () => {
  describe('numbers', () => {
    test('returns a number unchanged', () => {
      expect(toNumber(3.2)).toBe(3.2)
    })
  })

  describe('strings', () => {
    test('converts a decimal string to a number', () => {
      expect(toNumber('3.2')).toBe(3.2)
    })
    test('ignores leading and trailing whitespace', () => {
      expect(toNumber('  5.90  ')).toBe(5.9)
    })
    test('converts an empty string to 0', () => {
      expect(toNumber('')).toBe(0)
    })
    test('returns NaN for a decimal comma', () => {
      expect(toNumber('5,90')).toBeNaN()
    })
    test('returns NaN for a number followed by a currency sign', () => {
      expect(toNumber('5.90 €')).toBeNaN()
    })
    test('return infinity for "Infinity" string', () => {
      expect(toNumber('Infinity')).toBe(Infinity)
    })
  })

  describe('null, undefined and booleans', () => {
    test('converts null to 0', () => {
      expect(toNumber(null)).toBe(0)
    })
    test('converts undefined to NaN', () => {
      expect(toNumber(undefined)).toBeNaN()
    })
    test('converts true to 1 and false to 0', () => {
      expect(toNumber(true)).toBe(1)
      expect(toNumber(false)).toBe(0)
    })
  })

  describe('unusual inputs (no errors expected)', () => {
    test('returns NaN for a symbol instead of throwing', () => {
      expect(() => toNumber(Symbol('a'))).not.toThrow()
      expect(toNumber(Symbol('a'))).toBeNaN()
    })
    test('returns NaN for a function', () => {
      expect(toNumber(() => 1)).toBeNaN()
    })
  })

  describe('objects', () => {
    test('uses valueOf method of an object', () => {
      expect(toNumber({ valueOf: () => 3.2 })).toBe(3.2)
    })
    test('perserves -0 returned by valueOf', () => {
      expect(toNumber({ valueOf: () => -0 })).toBe(-0)
    })
    test('converts an array with one number to that number', () => {
      expect(toNumber([3.2])).toBe(3.2)
    })
    test('handles an object without a valueOf method', () => {
      const obj = Object.create(null)
      obj.toString = () => '3.2'
      expect(toNumber(obj)).toBe(3.2)
    })
  })

  describe('binary, octal and hexadecimal strings', () => {
    test('converts a binary or octal string to a number', () => {
      expect(toNumber('0b101')).toBe(5)
      expect(toNumber('0o12')).toBe(10)
      expect(toNumber('0x1A')).toBe(26)
    })
    test('returns NaN for a signed hexadecimal string', () => {
      expect(toNumber('-0x1A')).toBeNaN()
    })
  })

})