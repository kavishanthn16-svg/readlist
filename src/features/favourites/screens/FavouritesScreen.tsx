import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../../theme/ThemeProvider';

export default function FavouritesScreen() {
  const { colors, spacing, typography } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={[styles.content, { padding: spacing.xxl }]}>
        <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl }]}>
          Favourites
        </Text>
        <Text style={[styles.message, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.sm }]}>
          Books you save will appear here.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flex: 1, justifyContent: 'center' },
  title: { fontWeight: '700' },
  message: { maxWidth: 360 },
});
