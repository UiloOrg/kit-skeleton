import type { Props as USkeletonProps } from './USkeleton.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    USkeleton?: UiloComponentDefault<USkeletonProps, object, object>;
  }
}
