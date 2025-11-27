/**
 * @fileoverview Comprehensive tests for the catry function
 * Covers synchronous functions, async functions, mixed scenarios, and edge cases
 */
const catry = require('../src/index.js');

/**
 * Covers synchronous functions, async functions, mixed scenarios, and edge cases
 */
describe('catry function - comprehensive tests', () => {
    test('1. should handle synchronous functions that return a value', async () => {
        const result = await catry(() => 42);
        expect(result).toEqual({ error: null, result: 42 });
    });

    test('2. should handle synchronous functions that throw an error', async () => {
        const result = await catry(() => { throw new Error('Error'); });
        expect(result).toEqual({ error: new Error('Error'), result: undefined });
    });

    test('3. should handle async functions that resolve', async () => {
        const result = await catry(async () => 42);
        expect(result).toEqual({ error: null, result: 42 });
    });

    test('4. should handle async functions that reject', async () => {
        const result = await catry(async () => Promise.reject(new Error('Error')));
        expect(result).toEqual({ error: new Error('Error'), result: undefined });
    });

    test('5. should handle multiple tasks', async () => {
        const result = await catry(
            async () => 42,
            async () => Promise.reject(new Error('Error')),
            () => 'Hello'
        );
        expect(result).toEqual([
            { error: null, result: 42 },
            { error: new Error('Error'), result: undefined },
            { error: null, result: 'Hello' }
        ]);
    });

    test('6. should handle mixed sync and async tasks', async () => {
        const result = await catry(
            () => 42,
            async () => Promise.reject(new Error('Error')),
            () => 'Hello'
        );
        expect(result).toEqual([
            { error: null, result: 42 },
            { error: new Error('Error'), result: undefined },
            { error: null, result: 'Hello' }
        ]);
    });

    test('7. should handle direct values', async () => {
        const result = await catry(42, 'Hello', null);
        expect(result).toEqual([
            { error: null, result: 42 },
            { error: null, result: 'Hello' },
            { error: null, result: null }
        ]);
    });
    
    test('8. should handle no tasks', async () => {
        const result = await catry();
        expect(result).toEqual({ error: new Error('catry: no tasks provided'), result: undefined });
    });
});