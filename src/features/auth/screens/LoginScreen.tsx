import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../../../components/Button';
import { TextField } from '../../../components/TextField';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { getApiErrorMessage, useLoginMutation } from '../authApi';
import { setAuthenticated } from '../authSlice';
import { loginSchema, type LoginFormValues } from '../schemas';
import { saveToken } from '../tokenStorage';
import { userFromLoginResponse } from '../types';
import { useTheme } from '../../../theme/ThemeProvider';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation, route }: Props) {
  const { colors, spacing, typography } = useTheme();
  const dispatch = useAppDispatch();
  const authError = useAppSelector((state) => state.auth.error);
  const [login, { isLoading }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  async function onSubmit(values: LoginFormValues) {
    setSubmitError(null);

    try {
      const response = await login(values).unwrap();
      await saveToken(response.accessToken);
      dispatch(setAuthenticated(userFromLoginResponse(response)));
    } catch (error) {
      setSubmitError(
        getApiErrorMessage(
          error,
          'Unable to sign in. Check your credentials and try again.',
        ),
      );
    }
  }

  const visibleError = submitError ?? authError;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <View style={[styles.content, { padding: spacing.xxl }]}>
          <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl }]}>Welcome back</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.sm }]}>Sign in to continue discovering your next great read.</Text>
          {route.params?.registrationMessage ? (
            <Text accessibilityLiveRegion="polite" style={[styles.success, { color: colors.success, marginTop: spacing.lg }]}>{route.params.registrationMessage}</Text>
          ) : null}
          {visibleError ? (
            <Text accessibilityLiveRegion="assertive" style={[styles.error, { color: colors.error, marginTop: spacing.lg }]}>{visibleError}</Text>
          ) : null}
          <View style={{ marginTop: spacing.xxxl }}>
            <Controller
              control={control}
              name="username"
              render={({ field: { onChange, onBlur, value }, fieldState }) => (
                <TextField label="Username" placeholder="Enter your username" autoCapitalize="none" autoCorrect={false} accessibilityLabel="Username" value={value} onBlur={onBlur} onChangeText={onChange} error={fieldState.error?.message} />
              )}
            />
            <View style={{ marginTop: spacing.lg }}>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value }, fieldState }) => (
                  <TextField label="Password" placeholder="Enter your password" secureTextEntry={!showPassword} accessibilityLabel="Password" value={value} onBlur={onBlur} onChangeText={onChange} error={fieldState.error?.message} />
                )}
              />
            </View>
            <View style={{ marginTop: spacing.sm }}>
              <Button title={showPassword ? 'Hide password' : 'Show password'} variant="secondary" onPress={() => setShowPassword((current) => !current)} accessibilityLabel={showPassword ? 'Hide password' : 'Show password'} />
            </View>
            <View style={{ marginTop: spacing.xxl }}>
              <Button title="Sign in" onPress={() => { handleSubmit(onSubmit)(); }} loading={isLoading} disabled={isLoading} />
            </View>
            <View style={{ marginTop: spacing.lg }}>
              <Button title="Create an account" variant="secondary" onPress={() => navigation.navigate('Register')} disabled={isLoading} />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  keyboardView: { flex: 1 },
  content: { flex: 1, justifyContent: 'center' },
  title: { fontWeight: '700' },
  subtitle: { maxWidth: 360 },
  success: { lineHeight: 20 },
  error: { lineHeight: 20 },
});
