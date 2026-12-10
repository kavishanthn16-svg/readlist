import Feather from '@react-native-vector-icons/feather';
import React, { memo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../../../theme/ThemeProvider';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { add, remove, selectIsFavourite } from '../../favourites/favouritesSlice';
import { getBookCoverUrl } from '../cover';
import type { Book } from '../types';

interface BookCardProps {
  book: Book;
  onPress: (bookId: string) => void;
}

function BookCover({ book }: { book: Book }) {
  const { colors, radii, spacing } = useTheme();
  const [hasImageError, setHasImageError] = useState(false);
  const coverUrl = getBookCoverUrl(book.coverId);

  if (!coverUrl || hasImageError) {
    return (
      <View accessibilityLabel="Book cover unavailable" style={[styles.cover, styles.coverPlaceholder, { backgroundColor: colors.primaryMuted, borderRadius: radii.sm }]}>
        <Feather accessible={false} color={colors.primary} name="book-open" size={28} />
        <Text style={{ color: colors.primary, marginTop: spacing.xs }}>No cover</Text>
      </View>
    );
  }

  return (
    <Image accessibilityLabel={`Cover of ${book.title}`} onError={() => setHasImageError(true)} source={{ uri: coverUrl }} style={[styles.cover, { borderRadius: radii.sm }]} />
  );
}

function BookCardComponent({ book, onPress }: BookCardProps) {
  const { colors, radii, spacing, typography } = useTheme();
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector(selectIsFavourite(book.id));
  const authorText = book.authors.length > 0 ? book.authors.join(', ') : 'Unknown author';
  const yearText = book.year ? String(book.year) : 'Publication year unavailable';

  return (
    <Pressable
      accessibilityLabel={`${book.title} by ${authorText}`}
      accessibilityRole="button"
      onPress={() => onPress(book.id)}
      style={({ pressed }) => [styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.md, marginBottom: spacing.md, opacity: pressed ? 0.75 : 1, padding: spacing.md }]}
    >
      <BookCover book={book} />
      <View style={[styles.details, { marginLeft: spacing.md }]}>
        <Text numberOfLines={2} style={{ color: colors.text, fontSize: typography.fontSize.md, fontWeight: typography.fontWeight.semibold, lineHeight: typography.lineHeight.md }}>{book.title}</Text>
        <Text numberOfLines={2} style={{ color: colors.textMuted, fontSize: typography.fontSize.sm, lineHeight: typography.lineHeight.sm, marginTop: spacing.xs }}>{authorText}</Text>
        <Text style={{ color: colors.textMuted, fontSize: typography.fontSize.xs, lineHeight: typography.lineHeight.xs, marginTop: spacing.sm }}>{yearText}</Text>
      </View>
      <Pressable
        accessibilityLabel={isFavourite ? `Remove ${book.title} from favourites` : `Add ${book.title} to favourites`}
        accessibilityRole="button"
        accessibilityState={{ checked: isFavourite }}
        hitSlop={4}
        onPress={(event) => {
          event.stopPropagation();
          dispatch(isFavourite ? remove(book.id) : add(book));
        }}
        style={({ pressed }) => [styles.favouriteButton, { opacity: pressed ? 0.65 : 1 }]}
      >
        <Feather color={isFavourite ? colors.primary : colors.textMuted} name="heart" size={22} />
      </Pressable>
      <Feather accessible={false} color={colors.textMuted} name="chevron-right" size={20} />
    </Pressable>
  );
}

export const BookCard = memo(BookCardComponent);

const styles = StyleSheet.create({
  card: { alignItems: 'center', borderWidth: 1, flexDirection: 'row', minHeight: 112 },
  cover: { height: 88, width: 60 },
  coverPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  details: { flex: 1 },
  favouriteButton: { alignItems: 'center', justifyContent: 'center', minHeight: 48, minWidth: 48 },
});
