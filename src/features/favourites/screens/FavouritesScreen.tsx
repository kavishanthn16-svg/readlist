import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../../theme/ThemeProvider';
import { OfflineBanner } from '../../network/OfflineBanner';
import { useAppSelector } from '../../../app/hooks';
import { BookCard } from '../../books/components/BookCard';
import type { TabParamList } from '../../../app/navigation/types';
import type { FavouriteBook } from '../favouritesSlice';

type Props = BottomTabScreenProps<TabParamList, 'Favourites'>;

export default function FavouritesScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const favourites = useAppSelector((state) => state.favourites.items);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <OfflineBanner />
      <FlatList<FavouriteBook>
        contentContainerStyle={[styles.content, { padding: spacing.lg }]}
        data={favourites}
        keyExtractor={(book) => book.id}
        ListEmptyComponent={<View style={[styles.empty, { padding: spacing.lg }]}><Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl }]}>Favourites</Text><Text style={[styles.message, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.sm }]}>Save a book to find it here later.</Text></View>}
        renderItem={({ item }) => <BookCard book={item} onPress={(bookId) => navigation.navigate('Home', { screen: 'BookDetails', params: { bookId } })} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flexGrow: 1 },
  empty: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  title: { fontWeight: '700' },
  message: { maxWidth: 360 },
});
