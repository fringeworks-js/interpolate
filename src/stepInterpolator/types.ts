import type { EasingFunction } from '../_internal/_types';

export type { EasingFunction, Interpolator } from '../_internal/_types';

/**
 * 段を切り替えるタイミング（CSS の `steps()` の `<step-position>` と同じ）
 *
 * - `'jump-start'`: 始まった時点で最初の段に切り替わる
 * - `'jump-end'`: 終わった時点で最後の値に切り替わる
 * - `'jump-none'`: 始まりと終わりの値も、ほかの段と同じ長さだけ表示する
 * - `'jump-both'`: 始まった時点と終わった時点の両方で切り替わる
 */
export type StepPosition =
  'jump-start' | 'jump-end' | 'jump-none' | 'jump-both';

/**
 * `stepInterpolator` のオプション
 */
export type StepInterpolatorOptions = {
  /**
   * 段を切り替えるタイミング。デフォルトは `'jump-end'`（CSS の `steps()` と同じ）
   */
  position?: StepPosition;

  /**
   * 段に区切った後の `t` に適用するイージング関数。段の時間は等間隔のまま、値の飛び方が変わる
   */
  ease?: EasingFunction;
};
