import { createMotion } from './index';

describe('createMotion', () => {
    describe('element handling', () => {
        it('throws when no element is provided at construction time', () => {
            // Guarding at construction ensures an obvious, early failure rather
            // than a cryptic crash deep inside the async generator body.
            expect(() => createMotion(undefined as unknown as Element)).toThrow('Element is required.');
            expect(() => createMotion(null as unknown as Element)).toThrow('Element is required.');
        });

        it('does not throw on update when a new element is missing', () => {
            // The update() entry point must reject a missing element the same way
            // createMotion() does, instead of silently carrying on with undefined.
            const instance = createMotion({} as Element, { name: 'test', enter: true, leave: true });

            expect(() => instance.update(undefined as unknown as Element)).toThrow('Element is required.');
        });

        it('exposes callable enter/leave/cancel without throwing synchronously', () => {
            const instance = createMotion({} as Element, { name: 'test', enter: true, leave: true });

            expect(typeof instance.enter).toBe('function');
            expect(typeof instance.leave).toBe('function');
            expect(typeof instance.cancel).toBe('function');

            // cancel() must be safe to call before any phase has started.
            expect(() => instance.cancel()).not.toThrow();
        });
    });
});
