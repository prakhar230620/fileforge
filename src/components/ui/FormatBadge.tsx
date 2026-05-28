import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import Theme from '../../theme';

export enum FormatCategory {
  IMAGE = 'IMAGE',
  DOCUMENT = 'DOCUMENT',
  AUDIO = 'AUDIO',
  VIDEO = 'VIDEO',
  ARCHIVE = 'ARCHIVE',
  EBOOK = 'EBOOK',
  DATA = 'DATA',
  FONT = 'FONT',
}

interface FormatBadgeProps {
  format: string;
  category: FormatCategory;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const CATEGORY_COLORS: Record<FormatCategory, { text: string; background: string; border: string }> = {
  [FormatCategory.IMAGE]: {
    text: Theme.colors.image,
    background: Theme.colors.imageLight,
    border: `${Theme.colors.image}33`,
  },
  [FormatCategory.DOCUMENT]: {
    text: Theme.colors.document,
    background: Theme.colors.documentLight,
    border: `${Theme.colors.document}33`,
  },
  [FormatCategory.AUDIO]: {
    text: Theme.colors.audio,
    background: Theme.colors.audioLight,
    border: `${Theme.colors.audio}33`,
  },
  [FormatCategory.VIDEO]: {
    text: Theme.colors.video,
    background: Theme.colors.videoLight,
    border: `${Theme.colors.video}33`,
  },
  [FormatCategory.ARCHIVE]: {
    text: Theme.colors.archive,
    background: Theme.colors.archiveLight,
    border: `${Theme.colors.archive}33`,
  },
  [FormatCategory.EBOOK]: {
    text: Theme.colors.ebook,
    background: Theme.colors.ebookLight,
    border: `${Theme.colors.ebook}33`,
  },
  [FormatCategory.DATA]: {
    text: Theme.colors.data,
    background: Theme.colors.dataLight,
    border: `${Theme.colors.data}33`,
  },
  [FormatCategory.FONT]: {
    text: Theme.colors.font,
    background: Theme.colors.fontLight,
    border: `${Theme.colors.font}33`,
  },
};

const CATEGORY_DOT: Record<FormatCategory, string> = {
  [FormatCategory.IMAGE]: Theme.colors.image,
  [FormatCategory.DOCUMENT]: Theme.colors.document,
  [FormatCategory.AUDIO]: Theme.colors.audio,
  [FormatCategory.VIDEO]: Theme.colors.video,
  [FormatCategory.ARCHIVE]: Theme.colors.archive,
  [FormatCategory.EBOOK]: Theme.colors.ebook,
  [FormatCategory.DATA]: Theme.colors.data,
  [FormatCategory.FONT]: Theme.colors.font,
};

export const FormatBadge: React.FC<FormatBadgeProps> = ({
  format,
  category,
  size = 'md',
  style,
}) => {
  const palette = CATEGORY_COLORS[category] ?? CATEGORY_COLORS[FormatCategory.DOCUMENT];
  const dotColor = CATEGORY_DOT[category] ?? Theme.colors.textMuted;

  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.base,
        isSmall ? styles.sm : styles.md,
        {
          backgroundColor: palette.background,
          borderColor: palette.border,
        },
        style,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Text
        style={[
          styles.label,
          isSmall ? styles.labelSm : styles.labelMd,
          { color: palette.text },
        ]}
        numberOfLines={1}
      >
        {format.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Theme.borderRadius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  sm: {
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 2,
    gap: 3,
  },
  md: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
    gap: 4,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: Theme.borderRadius.full,
  },
  label: {
    fontWeight: Theme.typography.fontWeight.bold,
    letterSpacing: Theme.typography.letterSpacing.widest,
  },
  labelSm: {
    fontSize: Theme.typography.fontSize.xs,
  },
  labelMd: {
    fontSize: Theme.typography.fontSize.sm,
  },
});

export default FormatBadge;
