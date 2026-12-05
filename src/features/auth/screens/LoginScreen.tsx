import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../../../components/Button';
import { TextField } from '../../../components/TextField';
import { useTheme } from '../../../theme/ThemeProvider';
import type { AuthStackParamList, RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const rootNavigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={[styles.content, { padding: spacing.xxl }]}>
        <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl }]}>
          Welcome back
        </Text>
        <Text style={[styles.subtitle, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.sm }]}>
          Sign in to continue discovering your next great read.
        </Text>
        <View style={{ marginTop: spacing.xxxl }}>
          <TextField label="Email" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
          <View style={{ marginTop: spacing.lg }}>
            <TextField label="Password" placeholder="Enter your password" secureTextEntry />
          </View>
          <View style={{ marginTop: spacing.xxl }}>
            <Button title="Sign in" onPress={() => {}} />
          </View>
          <View style={{ marginTop: spacing.lg }}>
            <Button title="Create an account" variant="secondary" onPress={() => navigation.navigate('Register')} />
          </View>
          {__DEV__ ? (
            <View style={{ marginTop: spacing.xxl }}>
              <Button
                title="Development preview: open main app"
                variant="secondary"
                onPress={() => rootNavigation.navigate('Main')}
                accessibilityHint="Development-only navigation preview"
              />
            </View>
          ) : null}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flex: 1, justifyContent: 'center' },
  title: { fontWeight: '700' },
  subtitle: { maxWidth: 360 },
});
