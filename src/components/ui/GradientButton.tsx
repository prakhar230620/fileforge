import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import Theme from '../../theme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface GradientButtonProps {
  label: string;
  onPress: () => void;
  icon?: React.ReactNode;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

/**
 * Simulates a gradient using two overlapping views with different opacities.
 * For true gradients, replace with expo-linear-gradient or react-native-linear-gradient.
 */
export const GradientButton: React.FC<GradientButtonProps> = ({
  label,
  onPress,
  icon,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, Theme.animation.spring.snappy);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, Theme.animation.spring.gentle);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const isDisabled = disabled || loading;

  const containerStyle = [
    styles.base,
    variant === 'primary' && styles.primary,
    variant === 'secondary' && styles.secondary,
    variant === 'ghost' && styles.ghost,
    isDisabled && styles.disabled,
    style,
  ];

  return (
    <AnimatedTouchable
      activeOpacity={1}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      style={animatedStyle}
    >
      <View style={containerStyle}>
        {/* Gradient simulation: left-to-right overlay */}
        {variant === 'primary' && !isDisabled && (
          <>
            <View style={styles.gradientStart} />
            <View style={styles.gradientEnd} />
            <View style={styles.shimmer} />
          </>
        )}
        {variant === 'secondary' && !isDisabled && (
          <View style={styles.secondaryGlow} />
        )}

        <View style={styles.content}>
          {loading ? (
            <ActivityIndicator
              size="small"
              color={variant === 'ghost' ? Theme.colors.primary : Theme.colors.textPrimary}
            />
          ) : (
            <>
              {icon && <View style={styles.iconWrapper}>{icon}</View>}
              <Text
                style={[
                  styles.label,
                  variant === 'ghost' && styles.labelGhost,
                  isDisabled && styles.labelDisabled,
                  textStyle,
                ]}
              >
                {label}
              </Text>
            </>
          )}
        </View>
      </View>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: Theme.borderRadius.md,
    overflow: 'hidden',
    minHeight: 52,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  primary: {
    backgroundColor: Theme.colors.primary,
    ...Theme.shadows.primary,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Theme.colors.primary,
  },
  ghost: {
    backgroundColor: 'rgba(109,40,217,0.12)',
  },
  disabled: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderColor: 'transparent',
    shadowColor: 'transparent',
    elevation: 0,
  },
  gradientStart: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Theme.colors.primary,
  },
  gradientEnd: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Theme.colors.secondary,
    opacity: 0.6,
    left: '50%',
  },
  shimmer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  secondaryGlow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(109,40,217,0.08)',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.xl,
    paddingVertical: Theme.spacing.md,
  },
  iconWrapper: {
    marginRight: 2,
  },
  label: {
    color: Theme.colors.textPrimary,
    fontSize: Theme.typography.fontSize.md,
    fontWeight: Theme.typography.fontWeight.semiBold,
    letterSpacing: Theme.typography.letterSpacing.wide,
  },
  labelGhost: {
    color: Theme.colors.primary,
  },
  labelDisabled: {
    color: Theme.colors.textMuted,
  },
});

export default GradientButton;
