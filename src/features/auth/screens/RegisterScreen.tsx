import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Controller, useForm, type Control } from 'react-hook-form';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../../../components/Button';
import { TextField } from '../../../components/TextField';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { getApiErrorMessage, useRegisterMutation } from '../authApi';
import { registrationSchema, type RegistrationFormValues } from '../schemas';
import { useTheme } from '../../../theme/ThemeProvider';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const [register, { isLoading }] = useRegisterMutation();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { control, handleSubmit } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { firstName: '', lastName: '', username: '', password: '', confirmPassword: '' },
  });

  async function onSubmit(values: RegistrationFormValues) {
    setSubmitError(null);

    try {
      await register({ firstName: values.firstName, lastName: values.lastName, username: values.username, password: values.password }).unwrap();
      navigation.replace('Login', {
        registrationMessage: 'Registration simulated successfully. The account is not permanently stored. Use emilys / emilyspass to sign in.',
      });
    } catch (error) {
      setSubmitError(getApiErrorMessage(error, 'Unable to complete registration. Please try again.'));
    }
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.keyboardView}>
        <ScrollView contentContainerStyle={[styles.content, { padding: spacing.xxl }]} keyboardShouldPersistTaps="handled">
          <Text style={[styles.title, { color: colors.text, fontSize: typography.fontSize.xxl, lineHeight: typography.lineHeight.xxl }]}>Start your reading list</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted, fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.md, marginTop: spacing.sm }]}>Create an account to keep your discoveries together.</Text>
          {submitError ? <Text accessibilityLiveRegion="assertive" style={[styles.error, { color: colors.error, marginTop: spacing.lg }]}>{submitError}</Text> : null}
          <View style={{ marginTop: spacing.xxxl }}>
            <RegistrationField control={control} name="firstName" label="First name" placeholder="Your first name" />
            <View style={{ marginTop: spacing.lg }}><RegistrationField control={control} name="lastName" label="Last name" placeholder="Your last name" /></View>
            <View style={{ marginTop: spacing.lg }}><RegistrationField control={control} name="username" label="Username" placeholder="Choose a username" autoCapitalize="none" autoCorrect={false} /></View>
            <View style={{ marginTop: spacing.lg }}><RegistrationField control={control} name="password" label="Password" placeholder="Create a password" secureTextEntry /></View>
            <View style={{ marginTop: spacing.lg }}><RegistrationField control={control} name="confirmPassword" label="Confirm password" placeholder="Repeat your password" secureTextEntry /></View>
            <View style={{ marginTop: spacing.xxl }}><Button title="Register" onPress={() => { handleSubmit(onSubmit)(); }} loading={isLoading} disabled={isLoading} /></View>
            <View style={{ marginTop: spacing.lg }}><Button title="Back to sign in" variant="secondary" onPress={() => navigation.goBack()} disabled={isLoading} /></View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function RegistrationField({
  control,
  name,
  label,
  placeholder,
  ...props
}: {
  control: Control<RegistrationFormValues>;
  name: keyof RegistrationFormValues;
  label: string;
  placeholder: string;
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState }) => (
        <TextField {...props} label={label} placeholder={placeholder} accessibilityLabel={label} value={value} onBlur={onBlur} onChangeText={onChange} error={fieldState.error?.message} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  keyboardView: { flex: 1 },
  content: { flexGrow: 1 },
  title: { fontWeight: '700' },
  subtitle: { maxWidth: 360 },
  error: { lineHeight: 20 },
});
