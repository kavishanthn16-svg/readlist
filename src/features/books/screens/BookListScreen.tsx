import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../../../components/Button';
import type { HomeStackParamList } from '../../../app/navigation/types';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { authApi } from '../../auth/authApi';
import { logout } from '../../auth/authSlice';
import { clearToken } from '../../auth/tokenStorage';
import { useTheme } from '../../../theme/ThemeProvider';

type Props = NativeStackScreenProps<HomeStackParamList, 'BookList'>;

export default function BookListScreen({ navigation }: Props) {
  const { colors, spacing, typography, radii } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  async function handleLogout() {
    try {
      await clearToken();
    } catch {
      // Clear in-memory authentication even if secure storage is unavailable.
    }

    dispatch(logout());
    dispatch(authApi.util.resetApiState());
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={[styles.content, { padding: spacing.xxl }]}>
        <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl }]}>
          Find your next read
        </Text>
        <Text style={[styles.message, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.sm }]}>
          Your book discovery space is ready. API-powered browsing will be added next.
        </Text>
        <View style={[styles.profile, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.lg, marginTop: spacing.xxl, padding: spacing.lg }]}>
          <Text style={[styles.profileTitle, { color: colors.text, fontSize: typography.fontSize.lg, lineHeight: typography.lineHeight.lg }]}>Hi, {user?.firstName ?? 'Reader'}</Text>
          <Text style={[styles.profileMessage, { color: colors.textMuted, fontSize: typography.fontSize.sm, lineHeight: typography.lineHeight.sm, marginTop: spacing.xs }]}>Profile</Text>
          <View style={{ marginTop: spacing.md }}>
            <Button title="Log out" variant="secondary" onPress={handleLogout} />
          </View>
        </View>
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
  profile: { borderWidth: 1 },
  profileTitle: { fontWeight: '700' },
  profileMessage: {},
});
