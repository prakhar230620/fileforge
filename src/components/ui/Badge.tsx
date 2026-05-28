import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import Theme from '../../theme';

type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  label: string;
  color?: string;
  backgroundColor?: string;
  size?: BadgeSize;
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  color = Theme.colors.textPrimary,
  backgroundColor = 'rgba(255,255,255,0.10)',
  size = 'md',
  style,
}) => {
  return (
    <View
      style={[
        styles.base,
        size === 'sm' ? styles.sm : styles.md,
        { backgroundColor },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          size === 'sm' ? styles.labelSm : styles.labelMd,
          { color },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: Theme.borderRadius.full,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  sm: {
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 2,
  },
  md: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
  },
  label: {
    fontWeight: Theme.typography.fontWeight.semiBold,
    letterSpacing: Theme.typography.letterSpacing.wider,
    textTransform: 'uppercase',
  },
  labelSm: {
    fontSize: Theme.typography.fontSize.xs,
  },
  labelMd: {
    fontSize: Theme.typography.fontSize.sm,
  },
});

export default Badge;
