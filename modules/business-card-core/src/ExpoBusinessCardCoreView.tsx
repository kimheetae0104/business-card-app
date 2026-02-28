import { requireNativeViewManager } from 'expo-modules-core';
import * as React from 'react';

import { ExpoBusinessCardCoreViewProps } from './ExpoBusinessCardCore.types';

const NativeView: React.ComponentType<ExpoBusinessCardCoreViewProps> =
  requireNativeViewManager('ExpoBusinessCardCore');

export default function ExpoBusinessCardCoreView(props: ExpoBusinessCardCoreViewProps) {
  return <NativeView {...props} />;
}
