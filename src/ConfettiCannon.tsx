import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ConfettiBurst, DEFAULT_COLORS, DEFAULT_SHAPES } from './ConfettiBurst';
import { ConfettiCannonProps } from './types';

/**
 * ConfettiCannon
 *
 * Drop this anywhere in your component tree (ideally near the root so it
 * renders above everything). Increment `burstKey` to fire a burst.
 *
 * @example
 * ```tsx
 * const [burstKey, setBurstKey] = useState(0);
 *
 * // fire on task complete
 * setBurstKey(k => k + 1);
 *
 * <ConfettiCannon burstKey={burstKey} count={80} />
 * ```
 */
export function ConfettiCannon({
  burstKey,
  count = 80,
  colors = DEFAULT_COLORS,
  shapes = DEFAULT_SHAPES,
  minSize = 4,
  maxSize = 8,
  minRiseDuration = 500,
  maxRiseDuration = 750,
  minFallDuration = 900,
  maxFallDuration = 1300,
  maxDelay = 180,
  fadeDuration = 400,
}: ConfettiCannonProps) {
  const [bursts, setBursts] = useState<number[]>([]);
  const burstIdRef = useRef(0);

  useEffect(() => {
    if (burstKey === 0) return;
    const newId = ++burstIdRef.current;
    setBursts((prev) => [...prev, newId]);
  }, [burstKey]);

  const handleDone = useCallback((id: number) => {
    setBursts((prev) => prev.filter((b) => b !== id));
  }, []);

  // Render nothing when idle — zero touch interception
  if (bursts.length === 0) return null;

  return (
    <View style={styles.overlay} pointerEvents="none">
      {bursts.map((id) => (
        <ConfettiBurst
          key={id}
          id={id}
          count={count}
          colors={colors}
          shapes={shapes}
          minSize={minSize}
          maxSize={maxSize}
          minRiseDuration={minRiseDuration}
          maxRiseDuration={maxRiseDuration}
          minFallDuration={minFallDuration}
          maxFallDuration={maxFallDuration}
          maxDelay={maxDelay}
          fadeDuration={fadeDuration}
          onDone={handleDone}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
});
