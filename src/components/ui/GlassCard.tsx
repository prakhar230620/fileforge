import React, { useEffect } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import Theme from '../../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  onPress?: () => void;
  animated?: boolean;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  onPress,
  animated = false,
}) => {
  const opacity = useSharedValue(animated ? 0 : 1);
  const scale = useSharedValue(animated ? 0.95 : 1);
  const pressScale = useSharedValue(1);

  useEffect(() => {
    if (animated) {
      opacity.value = withTiming(1, {
        duration: Theme.animation.duration.slow,
        easing: Easing.out(Easing.cubic),
      });
      scale.value = withSpring(1, Theme.animation.spring.gentle);
    }
  }, [animated]);

  const entranceStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value * pressScale.value }],
  }));

  const handlePressIn = () => {
    if (onPress) {
      pressScale.value = withSpring(0.97, Theme.animation.spring.snappy);
    }
  };

  const handlePressOut = () => {
    if (onPress) {
      pressScale.value = withSpring(1, Theme.animation.spring.gentle);
    }
  };

  const flatStyle = Array.isArray(style) ? StyleSheet.flatten(style) : style;

  const containerContent = (
    <Animated.View style={[styles.card, flatStyle, entranceStyle]}>
      <View style={styles.innerBorder} pointerEvents="none" />
      {children}
    </Animated.View>
  );

  if (onPress) {
    return (
      <AnimatedTouchable
        activeOpacity={1}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        {containerContent}
      </AnimatedTouchable>
    );
  }

  return containerContent;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.base,
    borderWidth: 1,
    borderColor: Theme.colors.cardBorder,
    overflow: 'hidden',
    ...Theme.shadows.md,
  },
  innerBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: Theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
  },
});

export default GlassCard;
