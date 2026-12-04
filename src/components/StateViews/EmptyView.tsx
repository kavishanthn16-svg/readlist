import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';

export interface EmptyViewProps {
  message?: string;
}

export function EmptyView({ message = 'Nothing to show yet.' }: EmptyViewProps) {
  const { colors, spacing, typography } = useTheme();
  const messageStyle = StyleSheet.create({
    message: {
      color: colors.textMuted,
      fontSize: typography.fontSize.md,
      lineHeight: typography.lineHeight.md,
      paddingHorizontal: spacing.xxl,
      textAlign: 'center',
    },
  }).message;

  return (
    <View style={styles.container}>
      <Text style={messageStyle}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
});
