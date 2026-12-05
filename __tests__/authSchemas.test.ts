import {
  loginSchema,
  registrationSchema,
} from '../src/features/auth/schemas';

describe('loginSchema', () => {
  it('accepts valid login data', () => {
    expect(
      loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' })
        .success,
    ).toBe(true);
  });

  it('rejects a username shorter than three characters', () => {
    const result = loginSchema.safeParse({ username: 'em', password: 'emilyspass' });

    expect(result.success).toBe(false);
  });

  it('rejects a password shorter than six characters', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: 'short' });

    expect(result.success).toBe(false);
  });
});

describe('registrationSchema', () => {
  const validRegistration = {
    firstName: 'Emily',
    lastName: 'Johnson',
    username: 'emily-new',
    password: 'secret1',
    confirmPassword: 'secret1',
  };

  it('accepts valid registration data', () => {
    expect(registrationSchema.safeParse(validRegistration).success).toBe(true);
  });

  it('requires a first name', () => {
    expect(
      registrationSchema.safeParse({ ...validRegistration, firstName: '' })
        .success,
    ).toBe(false);
  });

  it('requires a last name', () => {
    expect(
      registrationSchema.safeParse({ ...validRegistration, lastName: '' }).success,
    ).toBe(false);
  });

  it('rejects mismatched passwords', () => {
    const result = registrationSchema.safeParse({
      ...validRegistration,
      confirmPassword: 'different',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path).toEqual(['confirmPassword']);
    }
  });

  it('requires a confirmation password', () => {
    expect(
      registrationSchema.safeParse({ ...validRegistration, confirmPassword: '' })
        .success,
    ).toBe(false);
  });
});
