import { createApp, defineComponent, h } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';
import PageDemo from '../../examples/PageDemo.vue';
import ShapesDemo from '../../examples/ShapesDemo.vue';

const App = defineComponent({
  setup() {
    return () =>
      h('main', { class: 'e2e-page' }, [
        h('section', { id: 'basic' }, [h(BasicDemo)]),
        h('section', { id: 'features' }, [h(FeaturesDemo)]),
        h('section', { id: 'page' }, [h(PageDemo)]),
        h('section', { id: 'shapes' }, [h(ShapesDemo)]),
      ]);
  },
});

createApp(App).mount('#app');
