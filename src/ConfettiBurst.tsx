import React, { useEffect, useRef } from 'react';
import { Animated, Easing, useWindowDimensions } from 'react-native';
import { PieceView } from './PieceView';
import { ConfettiBurstProps, Piece, Shape } from './types';
import { buildPieces, rand } from './utils';

export const DEFAULT_COLORS: string[] = [
  '#FF3B30', '#FF9500', '#34C759', '#007AFF',
  '#AF52DE', '#FFD60A', '#FF2D55', '#5AC8FA',
];

export const DEFAULT_SHAPES: Shape[] = ['rect', 'circle', 'triangle'];

export function ConfettiBurst({
  id,
  count,
  colors,
  shapes,
  minSize,
  maxSize,
  minRiseDuration,
  maxRiseDuration,
  minFallDuration,
  maxFallDuration,
  maxDelay,
  fadeDuration,
  onDone,
}: ConfettiBurstProps) {
  const { width: W, height: H } = useWindowDimensions();

  // Build pieces once per mount using current dimensions
  const pieces = useRef<Piece[]>(
    buildPieces(count, colors, shapes, minSize, maxSize, W, H),
  );
  const masterAnim = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    const anims = pieces.current.map((p) => {
      const fromLeft = p.id % 2 === 0;
      const driftX = fromLeft
        ? p.spawnX + rand(W * 0.1, W * 0.55)
        : p.spawnX - rand(W * 0.1, W * 0.55);
      const peakY = rand(H * 0.05, H * 0.45);
      const rise = rand(minRiseDuration, maxRiseDuration);
      const fall = rand(minFallDuration, maxFallDuration);
      const total = rise + fall;
      const delay = rand(0, maxDelay);
      const holdDuration = Math.max(0, total - 120 - fadeDuration);

      return Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          // Horizontal drift
          Animated.timing(p.translateX, {
            toValue: driftX,
            duration: total,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          // Vertical arc: rise then fall
          Animated.sequence([
            Animated.timing(p.translateY, {
              toValue: peakY,
              duration: rise,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(p.translateY, {
              toValue: H + 40,
              duration: fall,
              easing: Easing.in(Easing.quad),
              useNativeDriver: true,
            }),
          ]),
          // Spin
          Animated.timing(p.rotate, {
            toValue: 1,
            duration: total,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
          // Fade in → hold → fade out
          Animated.sequence([
            Animated.timing(p.opacity, {
              toValue: 1,
              duration: 120,
              easing: Easing.out(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(p.opacity, {
              toValue: 1,
              duration: holdDuration,
              useNativeDriver: true,
            }),
            Animated.timing(p.opacity, {
              toValue: 0,
              duration: fadeDuration,
              easing: Easing.in(Easing.ease),
              useNativeDriver: true,
            }),
          ]),
        ]),
      ]);
    });

    masterAnim.current = Animated.parallel(anims);
    masterAnim.current.start(({ finished }: { finished: boolean }) => {
      if (finished) onDone(id);
    });

    return () => {
      masterAnim.current?.stop();
    };
  }, [
    W,
    H,
    minRiseDuration,
    maxRiseDuration,
    minFallDuration,
    maxFallDuration,
    maxDelay,
    fadeDuration,
    onDone,
    id,
  ]);

  return (
    <>
      {pieces.current.map((p) => (
        <PieceView key={p.id} piece={p} />
      ))}
    </>
  );
}
