import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../../../components/Button';
import type { HomeStackParamList } from '../../../app/navigation/types';
import { useTheme } from '../../../theme/ThemeProvider';

type Props = NativeStackScreenProps<HomeStackParamList, 'BookList'>;

export default function BookListScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={[styles.content, { padding: spacing.xxl }]}>
        <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl }]}>
          Find your next read
        </Text>
        <Text style={[styles.message, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.sm }]}>
          Your book discovery space is ready. API-powered browsing will be added next.
        </Text>
        <View style={{ marginTop: spacing.xxl }}>
          <Button
            title="Open Sample Book"
            onPress={() => navigation.navigate('BookDetails', { bookId: 'OL45804W' })}
          />
        </View>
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
