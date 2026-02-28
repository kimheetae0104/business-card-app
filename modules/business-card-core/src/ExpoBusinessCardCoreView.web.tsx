import * as React from 'react';

import { ExpoBusinessCardCoreViewProps } from './ExpoBusinessCardCore.types';

export default function ExpoBusinessCardCoreView(props: ExpoBusinessCardCoreViewProps) {
  return (
    <div>
      <span>{props.name}</span>
    </div>
  );
}
