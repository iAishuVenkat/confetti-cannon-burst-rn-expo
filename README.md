# confetti-cannon-burst-rn-expo

A physics-based confetti burst animation for React Native and Expo. Particles launch from the bottom corners like party poppers, follow a gravity arc, and run entirely on the native thread via `useNativeDriver: true`.

---

## Preview

<p align="center">
  <img src="https://raw.githubusercontent.com/iAishuVenkat/confetti-cannon-burst-rn-expo/main/assets/effect_Animation.gif" alt="Confetti cannon burst animation" width="320" />
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/iAishuVenkat/confetti-cannon-burst-rn-expo/main/assets/effect1.png" alt="Confetti burst effect 1" width="280" />
  &nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/iAishuVenkat/confetti-cannon-burst-rn-expo/main/assets/effect2.png" alt="Confetti burst effect 2" width="280" />
</p>

Particles spawn from the bottom-left and bottom-right corners, arc upward to a random peak, then fall off screen — with spin and fade. Multiple bursts can play simultaneously.

---

## Installation

```sh
npm install confetti-cannon-burst-rn-expo react-native-svg
```

or with Yarn:

```sh
yarn add confetti-cannon-burst-rn-expo react-native-svg
```

### Expo

If you're using Expo, install the Expo-compatible version of `react-native-svg`:

```sh
npx expo install react-native-svg
```

### Bare React Native

For bare React Native projects, link the native module:

```sh
cd ios && pod install
```

---

## Usage

```tsx
import React, { useState } from 'react';
import { Button, View } from 'react-native';
import { ConfettiCannon } from 'confetti-cannon-burst-rn-expo';

export default function App() {
  const [burstKey, setBurstKey] = useState(0);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button
        title="🎉 Celebrate!"
        onPress={() => setBurstKey((k) => k + 1)}
      />

      {/* Place near the root so it renders above everything */}
      <ConfettiCannon burstKey={burstKey} />
    </View>
  );
}
```

> **Tip:** Place `<ConfettiCannon />` near the root of your component tree (e.g. inside your screen or navigator) so it renders above all other UI. It uses `pointerEvents="none"` so it never blocks touches.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `burstKey` | `number` | **required** | Increment to trigger a new burst. Each increment fires one independent burst. |
| `count` | `number` | `80` | Number of particles per burst. |
| `colors` | `string[]` | 8 vivid colors | Array of hex/rgb colors. One is picked randomly per particle. |
| `shapes` | `Shape[]` | `['rect','circle','triangle']` | Array of shapes. One is picked randomly per particle. |
| `minSize` | `number` | `4` | Minimum particle size in dp. |
| `maxSize` | `number` | `8` | Maximum particle size in dp. |
| `minRiseDuration` | `number` | `500` | Minimum rise duration in ms. |
| `maxRiseDuration` | `number` | `750` | Maximum rise duration in ms. |
| `minFallDuration` | `number` | `900` | Minimum fall duration in ms. |
| `maxFallDuration` | `number` | `1300` | Maximum fall duration in ms. |
| `maxDelay` | `number` | `180` | Maximum stagger delay between particles in ms. |
| `fadeDuration` | `number` | `400` | Fade-out duration at the end of each particle's life in ms. |

---

## Advanced: Using `ConfettiBurst` directly

If you need lower-level control, you can use `ConfettiBurst` directly:

```tsx
import { ConfettiBurst, DEFAULT_COLORS, DEFAULT_SHAPES } from 'confetti-cannon-burst-rn-expo';
```

---

## Types

```ts
import type { ConfettiCannonProps, ConfettiBurstProps, Shape, Piece } from 'confetti-cannon-burst-rn-expo';
```

---

## How it works

- All animations use `useNativeDriver: true` — zero JS thread involvement during animation.
- `useWindowDimensions()` is used instead of `Dimensions.get('window')` so orientation changes and foldable devices are handled correctly.
- Each burst is an independent component instance. Multiple bursts can overlap without interfering.
- When a burst finishes, it unmounts itself cleanly with no memory leaks.

---

## Peer Dependencies

| Package | Version |
|---|---|
| `react` | `>=18.0.0` |
| `react-native` | `>=0.73.0` |
| `react-native-svg` | `>=13.0.0` |

---

## License

MIT
