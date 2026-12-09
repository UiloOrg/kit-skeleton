import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { USkeleton } from '../src';

describe('USkeleton', () => {
  it('按行数渲染占位', () => {
    const wrapper = mount(USkeleton, { props: { rows: 4 } });
    expect(wrapper.findAll('.u-skeleton__row')).toHaveLength(4);
  });

  it('数值宽高转换为像素', () => {
    const wrapper = mount(USkeleton, { props: { rows: 1, width: 120, height: 18 } });
    const row = wrapper.find('.u-skeleton__row');
    expect(row.attributes('style')).toContain('width: calc(120 * var(--uilo-unit))');
    expect(row.attributes('style')).toContain('height: calc(18 * var(--uilo-unit))');
  });

  it('按 shapes 渲染矩形、圆形与文本行', () => {
    const wrapper = mount(USkeleton, {
      props: {
        shapes: [
          { type: 'rect', x: 0, y: 0, width: 100, height: 20, radius: 4 },
          { type: 'circle', x: 110, y: 0, width: 32, height: 32 },
          { type: 'text', x: 0, y: 40, width: 200, height: 40, rows: 3, gap: 4 },
        ],
      },
    });
    expect(wrapper.findAll('.u-skeleton__row')).toHaveLength(0);
    expect(wrapper.findAll('.u-skeleton__shape')).toHaveLength(2);
    expect(wrapper.findAll('.u-skeleton__lines')).toHaveLength(1);
    expect(wrapper.findAll('.u-skeleton__line')).toHaveLength(3);
    expect(wrapper.find('.u-skeleton__lines').attributes('style')).toContain(
      'gap: calc(4 * var(--uilo-unit))',
    );
    expect(wrapper.find('.u-skeleton__shape').attributes('style')).toContain(
      'left: calc(0 * var(--uilo-unit))',
    );
    expect(wrapper.find('.u-skeleton__shape--circle').attributes('style')).toContain(
      'border-radius: 50%',
    );
    expect(wrapper.attributes('style')).toContain('height: 100dvh');
    expect(wrapper.classes()).toContain('is-fullscreen');
  });

  it('关闭 fullscreen 时按形状内容高度渲染', () => {
    const wrapper = mount(USkeleton, {
      props: {
        fullscreen: false,
        shapes: [
          { type: 'rect', x: 0, y: 0, width: 100, height: 20, radius: 4 },
          { type: 'circle', x: 110, y: 0, width: 32, height: 32 },
        ],
      },
    });
    expect(wrapper.attributes('style')).toContain('height: calc(32 * var(--uilo-unit))');
    expect(wrapper.classes()).not.toContain('is-fullscreen');
  });

  it('对辅助技术隐藏', () => {
    const wrapper = mount(USkeleton);
    expect(wrapper.attributes('aria-hidden')).toBe('true');
  });
});
