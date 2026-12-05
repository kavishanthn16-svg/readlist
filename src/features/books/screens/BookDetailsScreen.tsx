import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { HomeStackParamList } from '../../../app/navigation/types';
import { useTheme } from '../../../theme/ThemeProvider';

type Props = NativeStackScreenProps<HomeStackParamList, 'BookDetails'>;

export default function BookDetailsScreen({ route }: Props) {
  const { colors, spacing, typography } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={[styles.content, { padding: spacing.xxl }]}>
        <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl }]}>
          Sample book
        </Text>
        <Text style={[styles.label, { color: colors.textMuted, fontSize: typography.fontSize.sm, lineHeight: typography.lineHeight.sm, marginTop: spacing.xl }]}>
          Received book ID
        </Text>
        <Text accessibilityLabel={`Book ID ${route.params.bookId}`} style={[styles.bookId, { color: colors.primary, fontSize: typography.fontSize.xl, lineHeight: typography.lineHeight.xl, marginTop: spacing.xs }]}>
          {route.params.bookId}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flex: 1 },
  title: { fontWeight: '700' },
  label: { fontWeight: '600' },
  bookId: { fontWeight: '700' },
});
