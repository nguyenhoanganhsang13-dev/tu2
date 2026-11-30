import { describe, expect, it } from 'vitest';
import { getCarouselNeighbors, parseRouteFromHash } from '../src/logic/router';

describe('UED Homepage & Assignment Router', () => {
  it('defaults root, #trang-chu, and unknown hashes to home view', () => {
    expect(parseRouteFromHash('')).toEqual({ view: 'home', sectionId: null });
    expect(parseRouteFromHash('#')).toEqual({ view: 'home', sectionId: null });
    expect(parseRouteFromHash('#trang-chu')).toEqual({ view: 'home', sectionId: null });
    expect(parseRouteFromHash('#home')).toEqual({ view: 'home', sectionId: null });
    expect(parseRouteFromHash('#unknown-xyz')).toEqual({ view: 'home', sectionId: null });
  });

  it('routes #bai-lam and Đề 16 section hashes to assignment view', () => {
    expect(parseRouteFromHash('#bai-lam')).toEqual({ view: 'assignment', sectionId: null });
    expect(parseRouteFromHash('#de-16')).toEqual({ view: 'assignment', sectionId: null });
    expect(parseRouteFromHash('#sec-network')).toEqual({
      view: 'assignment',
      sectionId: 'sec-network',
    });
    expect(parseRouteFromHash('#sec-themes')).toEqual({
      view: 'assignment',
      sectionId: 'sec-themes',
    });
  });

  it('computes wrap-around left/center/right indices for the 3-panel carousel', () => {
    expect(getCarouselNeighbors(0, 4)).toEqual({ prev: 3, current: 0, next: 1 });
    expect(getCarouselNeighbors(1, 4)).toEqual({ prev: 0, current: 1, next: 2 });
    expect(getCarouselNeighbors(3, 4)).toEqual({ prev: 2, current: 3, next: 0 });
    expect(getCarouselNeighbors(-1, 4)).toEqual({ prev: 2, current: 3, next: 0 });
  });
});
