import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { HomeStackParamList } from '../../../app/navigation/types';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { Button } from '../../../components/Button';
import { EmptyView, ErrorView, LoadingView } from '../../../components/StateViews';
import { useTheme } from '../../../theme/ThemeProvider';
import { authApi } from '../../auth/authApi';
import { logout } from '../../auth/authSlice';
import { clearToken } from '../../auth/tokenStorage';
import { useGetBooksQuery } from '../booksApi';
import { BookCard } from '../components/BookCard';
import type { Book } from '../types';

type Props = NativeStackScreenProps<HomeStackParamList, 'BookList'>;

export default function BookListScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { data = [], error, isFetching, isLoading, refetch } = useGetBooksQuery({ query: 'subject:fiction' });

  const handleLogout = useCallback(async () => {
    try {
      await clearToken();
    } catch {
      // Clear in-memory authentication even if secure storage is unavailable.
    }

    dispatch(logout());
    dispatch(authApi.util.resetApiState());
  }, [dispatch]);

  const openBook = useCallback((bookId: string) => {
    navigation.navigate('BookDetails', { bookId });
  }, [navigation]);

  const renderBook = useCallback(({ item }: { item: Book }) => (
    <BookCard book={item} onPress={openBook} />
  ), [openBook]);

  if (isLoading) {
    return <LoadingView message="Finding books..." />;
  }

  if (error) {
    return <ErrorView message="We couldn't load books right now." onRetry={refetch} />;
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <FlatList
        contentContainerStyle={{ padding: spacing.lg }}
        data={data}
        keyExtractor={(book) => book.id}
        ListEmptyComponent={<EmptyView message="No books were found. Try again in a moment." />}
        ListHeaderComponent={(
          <View style={{ marginBottom: spacing.lg }}>
            <View style={styles.headerRow}>
              <View style={styles.headerText}>
                <Text style={{ color: colors.text, fontSize: typography.fontSize.xxl, fontWeight: typography.fontWeight.bold, lineHeight: typography.lineHeight.xxl }}>Discover books</Text>
                <Text style={{ color: colors.textMuted, fontSize: typography.fontSize.sm, lineHeight: typography.lineHeight.sm, marginTop: spacing.xs }}>Hi, {user?.firstName ?? 'Reader'}</Text>
              </View>
              <Button title="Log out" onPress={handleLogout} variant="secondary" />
            </View>
          </View>
        )}
        onRefresh={refetch}
        refreshing={isFetching}
        renderItem={renderBook}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  headerRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  headerText: { flex: 1 },
});
