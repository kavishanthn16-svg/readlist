import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';

export interface ErrorViewProps {
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorView({
  message = 'Something went wrong. Please try again.',
  onRetry,
  retryLabel = 'Retry',
}: ErrorViewProps) {
  const { colors, radii, spacing, typography } = useTheme();
  const messageStyle = StyleSheet.create({
    message: {
      color: colors.error,
      fontSize: typography.fontSize.md,
      lineHeight: typography.lineHeight.md,
      marginBottom: onRetry ? spacing.lg : spacing.none,
      textAlign: 'center',
    },
  }).message;

  return (
    <View accessibilityLiveRegion="assertive" style={[styles.container, { padding: spacing.lg }]}>
      <Text style={messageStyle}>{message}</Text>
      {onRetry ? (
        <Pressable
          accessibilityLabel={retryLabel}
          accessibilityRole="button"
          onPress={onRetry}
          style={({ pressed }) => ({
            backgroundColor: colors.errorBackground,
            borderColor: colors.error,
            borderRadius: radii.md,
            borderWidth: 1,
            minHeight: 48,
            justifyContent: 'center',
            opacity: pressed ? 0.75 : 1,
            paddingHorizontal: spacing.xl,
          })}
        >
          <Text
            style={{
              color: colors.error,
              fontSize: typography.fontSize.md,
              fontWeight: typography.fontWeight.semibold,
              lineHeight: typography.lineHeight.md,
            }}
          >
            {retryLabel}
          </Text>
        </Pressable>
      ) : null}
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
