import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';

export interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string;
}

export function TextField({
  label,
  error,
  accessibilityLabel,
  style,
  ...textInputProps
}: TextFieldProps) {
  const { colors, radii, spacing, typography } = useTheme();

  return (
    <View style={styles.container}>
      <Text
        style={{
          color: colors.text,
          fontSize: typography.fontSize.sm,
          fontWeight: typography.fontWeight.semibold,
          lineHeight: typography.lineHeight.sm,
          marginBottom: spacing.sm,
        }}
      >
        {label}
      </Text>
      <TextInput
        {...textInputProps}
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: textInputProps.editable === false }}
        placeholderTextColor={colors.textMuted}
        style={[
          styles.input,
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.error : colors.border,
            borderRadius: radii.md,
            color: colors.text,
            fontSize: typography.fontSize.md,
            lineHeight: typography.lineHeight.md,
            paddingHorizontal: spacing.lg,
          },
          style,
        ]}
      />
      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          style={{
            color: colors.error,
            fontSize: typography.fontSize.sm,
            lineHeight: typography.lineHeight.sm,
            marginTop: spacing.xs,
          }}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    borderWidth: 1,
    minHeight: 48,
    paddingVertical: 12,
  },
});
