import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../../../components/Button';
import { TextField } from '../../../components/TextField';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { useTheme } from '../../../theme/ThemeProvider';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={[styles.content, { padding: spacing.xxl }]}>
        <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl }]}>
          Start your reading list
        </Text>
        <Text style={[styles.subtitle, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.sm }]}>
          Create an account to keep your discoveries together.
        </Text>
        <View style={{ marginTop: spacing.xxxl }}>
          <TextField label="Name" placeholder="Your name" autoCapitalize="words" />
          <View style={{ marginTop: spacing.lg }}>
            <TextField label="Email" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
          </View>
          <View style={{ marginTop: spacing.lg }}>
            <TextField label="Password" placeholder="Create a password" secureTextEntry />
          </View>
          <View style={{ marginTop: spacing.xxl }}>
            <Button title="Register" onPress={() => {}} />
          </View>
          <View style={{ marginTop: spacing.lg }}>
            <Button title="Back to sign in" variant="secondary" onPress={() => navigation.goBack()} />
          </View>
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
