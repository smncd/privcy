import { describe, expect, it } from 'vitest';
import Privcy from './main';

describe('window.Privcy', () => {
  it('should expose Privcy on window', () => {
    expect(window.Privcy).toBe(Privcy);
  });
});
