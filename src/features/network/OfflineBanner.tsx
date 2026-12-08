import Feather from '@react-native-vector-icons/feather';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { useNetworkStatus } from './useNetworkStatus';

export function OfflineBanner() {
  const { colors, spacing, typography } = useTheme();
  const { isOffline } = useNetworkStatus();

  if (!isOffline) return null;

  return (
    <View accessibilityLiveRegion="polite" accessibilityRole="alert" style={[styles.container, { backgroundColor: colors.errorBackground, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm }]}>
      <Feather accessibilityLabel="Offline" color={colors.error} name="wifi-off" size={18} />
      <Text style={{ color: colors.error, fontSize: typography.fontSize.sm, lineHeight: typography.lineHeight.sm, marginLeft: spacing.sm }}>
        You're offline – showing saved data
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
});
