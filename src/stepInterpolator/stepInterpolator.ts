import { _clampOr } from '../_internal/_numbers';
import type { Interpolator } from '../_internal/_types';
import type { StepInterpolatorOptions } from './types';

/**
 * interpolator に渡す `t` を段に区切り、値が段階的に切り替わる interpolator を返す
 *
 * `t` は CSS の `steps()` と同じ規則で区切る。区切った後の `t` に `ease` を適用してから interpolator に渡す。
 * 範囲外の `t` は 0 〜 1 に収めてから区切る
 * @param interpolator 段に区切る interpolator
 * @param count 段の数。小数は四捨五入し、1 未満や有限でない数の場合は 1。`'jump-none'` の場合は 2 以上にする
 * @param options オプション
 * @returns 段階的に切り替わる interpolator
 */
export default function stepInterpolator<T>(
  interpolator: Interpolator<T>,
  count: number,
  options: StepInterpolatorOptions = {},
): Interpolator<T> {
  const { position = 'jump-end', ease } = options;
  const rounded = Math.round(count);
  const stepCount = Math.max(
    position === 'jump-none' ? 2 : 1,
    rounded >= 1 && rounded < Infinity ? rounded : 1,
  );
  const jumpsAtStart = position === 'jump-start' || position === 'jump-both';
  // 切り替わる回数（CSS の steps() の jumps）
  const jumpCount =
    position === 'jump-both'
      ? stepCount + 1
      : position === 'jump-none'
        ? stepCount - 1
        : stepCount;

  return (t) => {
    const clamped = _clampOr(t, 0, 1, 0);
    const step = Math.min(
      Math.floor(clamped * stepCount) + (jumpsAtStart ? 1 : 0),
      jumpCount,
    );
    const stepped = step / jumpCount;
    return interpolator(ease ? ease(stepped) : stepped);
  };
}
