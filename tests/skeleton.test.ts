import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { USkeleton } from '../src';

describe('USkeleton', () => {
  it('按行数渲染占位', () => {
    const wrapper = mount(USkeleton, { props: { rows: 4 } });
    expect(wrapper.findAll('.u-skeleton__row')).toHaveLength(4);
  });

  it('对辅助技术隐藏', () => {
    const wrapper = mount(USkeleton);
    expect(wrapper.attributes('aria-hidden')).toBe('true');
  });
});
