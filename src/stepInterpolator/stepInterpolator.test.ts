import stepInterpolator from './stepInterpolator';

const identity = (t: number) => t;

describe('stepInterpolator', () => {
  describe("position: 'jump-end'（既定）", () => {
    const i = stepInterpolator(identity, 4);

    it('t を段に区切り、終わった時点で最後の値に切り替わる', () => {
      expect(i(0)).toBe(0);
      expect(i(0.24)).toBe(0);
      expect(i(0.25)).toBe(0.25);
      expect(i(0.6)).toBe(0.5);
      expect(i(0.99)).toBe(0.75);
      expect(i(1)).toBe(1);
    });
  });

  it("position: 'jump-start' は始まった時点で最初の段に切り替わる", () => {
    const i = stepInterpolator(identity, 4, { position: 'jump-start' });
    expect(i(0)).toBe(0.25);
    expect(i(0.24)).toBe(0.25);
    expect(i(0.25)).toBe(0.5);
    expect(i(0.99)).toBe(1);
    expect(i(1)).toBe(1);
  });

  it("position: 'jump-none' は始まりと終わりの値も同じ長さだけ表示する", () => {
    const i = stepInterpolator(identity, 5, { position: 'jump-none' });
    expect(i(0)).toBe(0);
    expect(i(0.19)).toBe(0);
    expect(i(0.2)).toBe(0.25);
    expect(i(0.79)).toBe(0.75);
    expect(i(0.8)).toBe(1);
    expect(i(1)).toBe(1);
  });

  it("position: 'jump-both' は始まった時点と終わった時点の両方で切り替わる", () => {
    const i = stepInterpolator(identity, 3, { position: 'jump-both' });
    expect(i(0)).toBe(0.25);
    expect(i(0.34)).toBe(0.5);
    expect(i(0.67)).toBe(0.75);
    expect(i(1)).toBe(1);
  });

  it('ease を区切った後の t に適用する', () => {
    const i = stepInterpolator((t) => t * 100, 4, { ease: (t) => t * t });
    expect([0, 0.25, 0.5, 0.75, 1].map(i)).toEqual([0, 6.25, 25, 56.25, 100]);
  });

  it('数値以外の interpolator にも使える', () => {
    const letters = (t: number) => 'abcde'.slice(0, Math.round(t * 5));
    const i = stepInterpolator(letters, 2);
    expect(i(0.3)).toBe('');
    expect(i(0.6)).toBe('abc');
    expect(i(1)).toBe('abcde');
  });

  it('範囲外の t は 0 〜 1 に収めてから区切る', () => {
    const i = stepInterpolator(identity, 4);
    expect(i(-1)).toBe(0);
    expect(i(2)).toBe(1);
    expect(i(NaN)).toBe(0);
  });

  describe('count', () => {
    it('小数は四捨五入する', () => {
      expect(stepInterpolator(identity, 2.4)(0.5)).toBe(0.5);
      expect(stepInterpolator(identity, 2.6)(0.5)).toBeCloseTo(1 / 3, 10);
    });

    it.each([0, -1, NaN, Infinity])('%s の場合は 1 段にする', (count) => {
      const i = stepInterpolator(identity, count);
      expect(i(0.99)).toBe(0);
      expect(i(1)).toBe(1);
    });

    it("'jump-none' で 2 未満の場合は 2 段にする", () => {
      const i = stepInterpolator(identity, 1, { position: 'jump-none' });
      expect(i(0.49)).toBe(0);
      expect(i(0.5)).toBe(1);
    });
  });
});
