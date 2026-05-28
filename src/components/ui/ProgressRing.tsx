import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Theme from '../../theme';

interface ProgressRingProps {
  progress: number; // 0-100
  size?: number;
  color?: string;
  label?: string;
  sublabel?: string;
}

export default function ProgressRing({
  progress,
  size = 120,
  color = Theme.colors.accent,
  label,
  sublabel,
}: ProgressRingProps) {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const strokeWidth = 6;
  const radius = (size - strokeWidth * 2) / 2;

  useEffect(() => {
    // Animate the rotation to represent progress
    Animated.timing(rotateAnim, {
      toValue: progress / 100,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [progress]);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Use quadrant approach: show different border colors to approximate arc
  const pct = Math.min(Math.max(progress, 0), 100);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Background ring */}
      <View style={[
        styles.ring,
        {
          width: size, height: size, borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: 'rgba(255,255,255,0.07)',
        },
      ]} />

      {/* Progress arc — top half */}
      {pct > 0 && (
        <View style={[
          styles.ring,
          {
            width: size, height: size, borderRadius: size / 2,
            borderWidth: strokeWidth,
            borderTopColor: color,
            borderRightColor: pct >= 25 ? color : 'transparent',
            borderBottomColor: pct >= 50 ? color : 'transparent',
            borderLeftColor: pct >= 75 ? color : 'transparent',
            transform: [{ rotate: `${(pct / 100) * 360}deg` }],
            opacity: 0.9,
          },
        ]} />
      )}

      {/* Center text */}
      <View style={styles.center}>
        {label !== undefined ? (
          <>
            <Text style={[styles.label, { color }]}>{label}</Text>
            {sublabel && <Text style={styles.sublabel}>{sublabel}</Text>}
          </>
        ) : (
          <>
            <Text style={[styles.pct, { color }]}>{Math.round(pct)}%</Text>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  ring: {
    position: 'absolute',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pct: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  label: {
    fontSize: 18,
    fontWeight: '700',
  },
  sublabel: {
    fontSize: 12,
    color: Theme.colors.textMuted,
    marginTop: 2,
  },
});
