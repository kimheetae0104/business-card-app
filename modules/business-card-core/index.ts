import { NativeModulesProxy, EventEmitter, Subscription } from 'expo-modules-core';

// Import the native module. On web, it will be resolved to ExpoBusinessCardCore.web.ts
// and on native platforms to ExpoBusinessCardCore.ts
import ExpoBusinessCardCoreModule from './src/ExpoBusinessCardCoreModule';
import ExpoBusinessCardCoreView from './src/ExpoBusinessCardCoreView';
import { ChangeEventPayload, ExpoBusinessCardCoreViewProps } from './src/ExpoBusinessCardCore.types';

// Get the native constant value.
export const PI = ExpoBusinessCardCoreModule.PI;

export function hello(): string {
  return ExpoBusinessCardCoreModule.hello();
}

export async function setValueAsync(value: string) {
  return await ExpoBusinessCardCoreModule.setValueAsync(value);
}

const emitter = new EventEmitter(ExpoBusinessCardCoreModule ?? NativeModulesProxy.ExpoBusinessCardCore);

export function addChangeListener(listener: (event: ChangeEventPayload) => void): Subscription {
  return emitter.addListener<ChangeEventPayload>('onChange', listener);
}

export { ExpoBusinessCardCoreView };
export type { ExpoBusinessCardCoreViewProps, ChangeEventPayload };
