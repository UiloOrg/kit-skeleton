/** 骨架屏属性。 */
export interface Props {
  /**
   * 行数。
   * @default 3
   */
  rows?: number;
  /**
   * 是否播放扫光动效。
   * @default true
   */
  animated?: boolean;
  /**
   * 每行宽度。
   * @default '100%'
   */
  width?: string;
  /**
   * 每行高度。
   * @default '12px'
   */
  height?: string;
}
