import { Animated } from 'react-native';

export type Shape = 'rect' | 'circle' | 'triangle';

export interface Piece {
  id: number;
  spawnX: number;
  color: string;
  shape: Shape;
  size: number;
  translateX: Animated.Value;
  translateY: Animated.Value;
  rotate: Animated.Value;
  opacity: Animated.Value;
}

export interface ConfettiBurstProps {
  id: number;
  count: number;
  colors: string[];
  shapes: Shape[];
  minSize: number;
  maxSize: number;
  minRiseDuration: number;
  maxRiseDuration: number;
  minFallDuration: number;
  maxFallDuration: number;
  maxDelay: number;
  fadeDuration: number;
  onDone: (id: number) => void;
}

export interface ConfettiCannonProps {
  /**
   * Increment this value to trigger a new burst.
   * Each increment spawns one independent burst — previous bursts keep playing.
   */
  burstKey: number;

  /**
   * Number of particles per burst.
   * @default 80
   */
  count?: number;

  /**
   * Colors used for the particles. Chosen randomly per particle.
   * @default ['#FF3B30','#FF9500','#34C759','#007AFF','#AF52DE','#FFD60A','#FF2D55','#5AC8FA']
   */
  colors?: string[];

  /**
   * Shapes used for the particles. Chosen randomly per particle.
   * @default ['rect', 'circle', 'triangle']
   */
  shapes?: Shape[];

  /**
   * Minimum particle size in dp.
   * @default 4
   */
  minSize?: number;

  /**
   * Maximum particle size in dp.
   * @default 8
   */
  maxSize?: number;

  /**
   * Minimum rise duration in ms.
   * @default 500
   */
  minRiseDuration?: number;

  /**
   * Maximum rise duration in ms.
   * @default 750
   */
  maxRiseDuration?: number;

  /**
   * Minimum fall duration in ms.
   * @default 900
   */
  minFallDuration?: number;

  /**
   * Maximum fall duration in ms.
   * @default 1300
   */
  maxFallDuration?: number;

  /**
   * Maximum stagger delay between particles in ms.
   * @default 180
   */
  maxDelay?: number;

  /**
   * Fade-out duration at the end of each particle's life in ms.
   * @default 400
   */
  fadeDuration?: number;
}
