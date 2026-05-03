import { Animated } from 'react-native';
import { Piece, Shape } from './types';

export function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function buildPieces(
  count: number,
  colors: string[],
  shapes: Shape[],
  minSize: number,
  maxSize: number,
  screenWidth: number,
  screenHeight: number,
): Piece[] {
  return Array.from({ length: count }, (_, i) => {
    const fromLeft = i % 2 === 0;
    const spawnX = fromLeft
      ? rand(screenWidth * 0.05, screenWidth * 0.3)
      : rand(screenWidth * 0.7, screenWidth * 0.95);

    return {
      id: i,
      spawnX,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      size: rand(minSize, maxSize),
      translateX: new Animated.Value(spawnX),
      translateY: new Animated.Value(screenHeight),
      rotate: new Animated.Value(0),
      opacity: new Animated.Value(0),
    };
  });
}
