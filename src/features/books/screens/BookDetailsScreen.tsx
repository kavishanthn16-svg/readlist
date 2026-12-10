import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from '@react-native-vector-icons/feather';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { HomeStackParamList } from '../../../app/navigation/types';
import { ErrorView, LoadingView } from '../../../components/StateViews';
import { Button } from '../../../components/Button';
import { OfflineBanner } from '../../network/OfflineBanner';
import { useNetworkStatus } from '../../network/useNetworkStatus';
import { useTheme } from '../../../theme/ThemeProvider';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { add, remove, selectIsFavourite } from '../../favourites/favouritesSlice';
import { selectFavourites } from '../../favourites/favouritesSlice';
import { useGetBookByIdQuery } from '../booksApi';
import { getBookCoverUrl } from '../cover';
import { loadDetails, formatSavedAt } from '../cache';
import { chooseDetailsData } from '../offlineFallback';

type Props = NativeStackScreenProps<HomeStackParamList, 'BookDetails'>;

export default function BookDetailsScreen({ route }: Props) {
  const { colors, radii, spacing, typography } = useTheme();
  const dispatch = useAppDispatch();
  const { isOffline } = useNetworkStatus();
  const cached = loadDetails(route.params.bookId);
  const favourite = useAppSelector((state) => selectFavourites(state).find((book) => book.id === route.params.bookId));
  const { data, error, isLoading, refetch } = useGetBookByIdQuery(route.params.bookId, { skip: isOffline, refetchOnReconnect: true });
  const display = chooseDetailsData(isOffline ? undefined : data, cached, favourite, isOffline);
  const isFavourite = useAppSelector(selectIsFavourite(route.params.bookId));

  if (isLoading && !display.data) return <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}><OfflineBanner /><LoadingView message="Loading book details" /></SafeAreaView>;
  if (!display.data) return <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}><OfflineBanner /><ErrorView message={isOffline ? 'This book is not available offline.' : 'Unable to load this book.'} onRetry={isOffline ? undefined : refetch} /></SafeAreaView>;
  const details = display.data;
  const coverUrl = getBookCoverUrl(details.coverId);
  const authorText = details.authors.length ? details.authors.join(', ') : 'Author unavailable';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <OfflineBanner />
      <ScrollView contentContainerStyle={[styles.content, { padding: spacing.xl }]}>
        {display.source === 'cache' ? <Text style={{ color: colors.textMuted, fontSize: typography.fontSize.xs, lineHeight: typography.lineHeight.xs, marginBottom: spacing.sm }}>Showing saved data · updated {formatSavedAt(display.savedAt)}</Text> : null}
        {error && !isOffline ? <Button title="Retry" onPress={refetch} variant="secondary" /> : null}
        <Pressable accessibilityLabel={isFavourite ? `Remove ${details.title} from favourites` : `Add ${details.title} to favourites`} accessibilityRole="button" accessibilityState={{ checked: isFavourite }} hitSlop={4} onPress={() => dispatch(isFavourite ? remove(details.id) : add({ id: details.id, title: details.title, authors: details.authors, coverId: details.coverId, year: details.year }))} style={({ pressed }) => [styles.favouriteButton, { opacity: pressed ? 0.65 : 1 }]}><Feather accessible={false} color={isFavourite ? colors.primary : colors.textMuted} name="heart" size={24} /></Pressable>
        {coverUrl ? <Image accessibilityLabel={`Cover of ${details.title}`} source={{ uri: coverUrl }} style={[styles.cover, { borderRadius: radii.sm }]} /> : <View accessibilityLabel="Book cover unavailable" style={[styles.cover, styles.coverPlaceholder, { backgroundColor: colors.primaryMuted, borderRadius: radii.sm }]}><Text style={{ color: colors.primary }}>No cover</Text></View>}
        <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl, marginTop: spacing.lg }]}>{details.title}</Text>
        <Text style={[styles.author, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.xs }]}>{authorText}</Text>
        <Text style={[styles.label, { color: colors.text, fontSize: typography.fontSize.lg, lineHeight: typography.lineHeight.lg, marginTop: spacing.xl }]}>Description</Text>
        <Text style={[styles.body, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.xs }]}>{details.description ?? 'Description unavailable.'}</Text>
        <Text style={[styles.label, { color: colors.text, fontSize: typography.fontSize.lg, lineHeight: typography.lineHeight.lg, marginTop: spacing.xl }]}>Subjects</Text>
        <Text style={[styles.body, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.xs }]}>{details.subjects.length ? details.subjects.join(', ') : 'Subjects unavailable.'}</Text>
        <Text style={[styles.label, { color: colors.text, fontSize: typography.fontSize.lg, lineHeight: typography.lineHeight.lg, marginTop: spacing.xl }]}>First publication</Text>
        <Text style={[styles.body, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.xs }]}>{details.firstPublishDate ?? 'Publication date unavailable.'}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flex: 1 },
  cover: { alignSelf: 'center', height: 240, width: 164 },
  coverPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  title: { fontWeight: '700' },
  author: {},
  label: { fontWeight: '600' },
  body: {},
  favouriteButton: { alignItems: 'center', alignSelf: 'flex-end', justifyContent: 'center', minHeight: 48, minWidth: 48 },
});
