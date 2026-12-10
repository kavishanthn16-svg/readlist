import Feather from '@react-native-vector-icons/feather';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';

export function ThemeToggle() {
  const { colors, mode, spacing, typography, toggleMode } = useTheme();
  const isDark = mode === 'dark';
  const nextMode = isDark ? 'light' : 'dark';

  return (
    <Pressable
      accessibilityLabel={`Switch to ${nextMode} mode`}
      accessibilityRole="button"
      accessibilityState={{ checked: isDark }}
      hitSlop={4}
      onPress={toggleMode}
      style={({ pressed }) => [styles.container, { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.7 : 1, paddingHorizontal: spacing.sm }]}
    >
      <Feather color={colors.primary} name={isDark ? 'sun' : 'moon'} size={18} />
      <Text style={{ color: colors.text, fontSize: typography.fontSize.xs, marginLeft: spacing.xs }}>{isDark ? 'Dark' : 'Light'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', borderRadius: 999, borderWidth: 1, flexDirection: 'row', minHeight: 48 },
});
