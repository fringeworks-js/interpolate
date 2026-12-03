import type { Formatter } from '@fringeworks/types';
import type { Rounding } from '../_internal/_types';

export type { Rounding } from '../_internal/_types';

// formatter オプションの型（Formatter と、その中の FormatFunction・FormatObject）。利用者が `@fringeworks/types` を入れずに使えるよう、ここから export する
export type {
  FormatFunction,
  FormatObject,
  Formatter,
} from '@fringeworks/types';

/**
 * `interpolateFormattedNumber` のオプション
 */
export type InterpolateFormattedNumberOptions = {
  /**
   * 数値を文字列にする関数、または `format` メソッドを持つオブジェクト（`Intl.NumberFormat` など）。デフォルトは実行環境のロケールの `Intl.NumberFormat` で、小数を `fractionDigits` 桁（20 桁まで）に固定して表示する
   */
  formatter?: Formatter<number>;
  /**
   * 途中の値を丸める小数の桁数。小数は四捨五入し、負の数・有限でない数の場合はデフォルトにする。デフォルトは `a` と `b` の小数の桁数の多い方
   */
  fractionDigits?: number;
  /**
   * 丸め方。デフォルトは `'round'`
   */
  rounding?: Rounding;
};
