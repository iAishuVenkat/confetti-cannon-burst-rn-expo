import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import Svg, { Circle, Polygon, Rect } from 'react-native-svg';
import { Piece } from './types';

const AnimatedView = Animated.createAnimatedComponent(View);

interface Props {
  piece: Piece;
}

export function PieceView({ piece }: Props) {
  const s = piece.size;
  const sz = s * 3;

  const rotateStr = piece.rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '720deg'],
  });

  return (
    <AnimatedView
      style={[
        styles.piece,
        {
          opacity: piece.opacity,
          transform: [
            { translateX: piece.translateX },
            { translateY: piece.translateY },
            { rotate: rotateStr },
          ],
        },
      ]}
    >
      <Svg width={sz} height={sz}>
        {piece.shape === 'rect' && (
          <Rect x={0} y={s * 0.6} width={s * 2.2} height={s * 0.75} fill={piece.color} rx={1} />
        )}
        {piece.shape === 'circle' && (
          <Circle cx={s} cy={s} r={s * 0.8} fill={piece.color} />
        )}
        {piece.shape === 'triangle' && (
          <Polygon points={`${s},0 ${s * 2.2},${s * 1.8} 0,${s * 1.8}`} fill={piece.color} />
        )}
      </Svg>
    </AnimatedView>
  );
}

const styles = StyleSheet.create({
  piece: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
