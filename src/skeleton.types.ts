/** 骨架形状类型。 */
export type SkeletonShapeType = 'rect' | 'circle' | 'text';

/** 基于真实 DOM 抽象出的骨架形状（坐标相对骨架容器）。 */
export interface SkeletonShape {
  /** 形状类型。 */
  type: SkeletonShapeType;
  /** 相对容器的左边距。 */
  x: number;
  /** 相对容器的上边距。 */
  y: number;
  /** 宽度。 */
  width: number;
  /** 高度。 */
  height: number;
  /** 圆角；`circle` 忽略该值。 */
  radius?: number;
  /** 文本行数；仅 `text` 使用。 */
  rows?: number;
  /** 文本行间距；仅 `text` 使用。 */
  gap?: number;
}

/** 骨架屏属性。 */
export interface Props {
  /**
   * 行数；未提供 `shapes` 时生效。
   * @default 3
   */
  rows?: number;
  /**
   * 是否播放扫光动效。
   * @default true
   */
  animated?: boolean;
  /**
   * 每行宽度；未提供 `shapes` 时生效。
   * @default '100%'
   */
  width?: string;
  /**
   * 每行高度；未提供 `shapes` 时生效。
   * @default '12px'
   */
  height?: string;
  /**
   * 形状列表；提供时按绝对定位渲染。
   * @default undefined
   */
  shapes?: SkeletonShape[];
  /**
   * 形状模式是否按视口高度（100vh）渲染并裁剪超出内容。
   * @default true
   */
  fullscreen?: boolean;
}
