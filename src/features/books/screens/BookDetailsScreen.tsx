import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from '@react-native-vector-icons/feather';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { HomeStackParamList } from '../../../app/navigation/types';
import { ErrorView, LoadingView } from '../../../components/StateViews';
import { useTheme } from '../../../theme/ThemeProvider';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { add, remove, selectIsFavourite } from '../../favourites/favouritesSlice';
import { useGetBookByIdQuery } from '../booksApi';
import { getBookCoverUrl } from '../cover';

type Props = NativeStackScreenProps<HomeStackParamList, 'BookDetails'>;

export default function BookDetailsScreen({ route }: Props) {
  const { colors, radii, spacing, typography } = useTheme();
  const dispatch = useAppDispatch();
  const { data, error, isLoading, refetch } = useGetBookByIdQuery(route.params.bookId);
  const isFavourite = useAppSelector(selectIsFavourite(route.params.bookId));

  if (isLoading) return <LoadingView message="Loading book details" />;
  if (error || !data) return <ErrorView message="Unable to load this book." onRetry={refetch} />;
  const coverUrl = getBookCoverUrl(data.coverId);
  const authorText = data.authors.length ? data.authors.join(', ') : 'Author unavailable';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={[styles.content, { padding: spacing.xl }]}>
        <Pressable accessibilityLabel={isFavourite ? `Remove ${data?.title ?? 'book'} from favourites` : `Add ${data?.title ?? 'book'} to favourites`} accessibilityRole="button" onPress={() => { if (!data) return; dispatch(isFavourite ? remove(data.id) : add({ id: data.id, title: data.title, authors: data.authors, coverId: data.coverId, year: data.year })); }} style={({ pressed }) => [styles.favouriteButton, { opacity: pressed ? 0.65 : 1 }]}><Feather color={isFavourite ? colors.primary : colors.textMuted} name="heart" size={24} /></Pressable>
        {coverUrl ? <Image accessibilityLabel={`Cover of ${data.title}`} source={{ uri: coverUrl }} style={[styles.cover, { borderRadius: radii.sm }]} /> : <View accessibilityLabel="Book cover unavailable" style={[styles.cover, styles.coverPlaceholder, { backgroundColor: colors.primaryMuted, borderRadius: radii.sm }]}><Text style={{ color: colors.primary }}>No cover</Text></View>}
        <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl, marginTop: spacing.lg }]}>{data.title}</Text>
        <Text style={[styles.author, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.xs }]}>{authorText}</Text>
        <Text style={[styles.label, { color: colors.text, fontSize: typography.fontSize.lg, lineHeight: typography.lineHeight.lg, marginTop: spacing.xl }]}>Description</Text>
        <Text style={[styles.body, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.xs }]}>{data.description ?? 'Description unavailable.'}</Text>
        <Text style={[styles.label, { color: colors.text, fontSize: typography.fontSize.lg, lineHeight: typography.lineHeight.lg, marginTop: spacing.xl }]}>Subjects</Text>
        <Text style={[styles.body, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.xs }]}>{data.subjects.length ? data.subjects.join(', ') : 'Subjects unavailable.'}</Text>
        <Text style={[styles.label, { color: colors.text, fontSize: typography.fontSize.lg, lineHeight: typography.lineHeight.lg, marginTop: spacing.xl }]}>First publication</Text>
        <Text style={[styles.body, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.xs }]}>{data.firstPublishDate ?? 'Publication date unavailable.'}</Text>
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
