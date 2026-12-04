import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';

export interface LoadingViewProps {
  message?: string;
}

export function LoadingView({ message = 'Loading' }: LoadingViewProps) {
  const { colors, spacing, typography } = useTheme();

  return (
    <View
      accessibilityLabel={message}
      accessibilityLiveRegion="polite"
      style={styles.container}
    >
      <ActivityIndicator color={colors.primary} />
      <Text
        style={{
          color: colors.textMuted,
          fontSize: typography.fontSize.md,
          lineHeight: typography.lineHeight.md,
          marginTop: spacing.md,
        }}
      >
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
    padding: 24,
  },
});
