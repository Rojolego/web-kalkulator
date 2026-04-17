import { add, subtract, multiply, divide, calculate } from './kalkulator.js'
import test from 'node:test'
import * as assert from 'node:assert'

test('add(2, 3) = 5', () => {
    assert.strictEqual(add(2, 3), 5)
})

test('subtract(5, 2) = 3', () => {
    assert.strictEqual(subtract(5, 2), 3)
})

test('multiply(4, 3) = 12', () => {
    assert.strictEqual(multiply(4, 3), 12)
})

test('divide(10, 2) = 5', () => {
    assert.strictEqual(divide(10, 2), 5)
})

test('divide by zero returns null', () => {
    assert.strictEqual(divide(10, 0), null)
})

test('calculate(7, 3, "+") = 10', () => {
    assert.strictEqual(calculate(7, 3, '+'), 10)
})

test('calculate(7, 3, "-") = 4', () => {
    assert.strictEqual(calculate(7, 3, '-'), 4)
})

test('calculate(7, 3, "*") = 21', () => {
    assert.strictEqual(calculate(7, 3, '*'), 21)
})

test('calculate(7, 0, "/") returns null', () => {
    assert.strictEqual(calculate(7, 0, '/'), null)
})
