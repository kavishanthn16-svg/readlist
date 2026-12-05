export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
}

export interface LoginResponse extends User {
  accessToken: string;
  refreshToken?: string;
}

export interface RegistrationResponse extends User {
  password?: string;
}

export function userFromLoginResponse(response: LoginResponse): User {
  return {
    id: response.id,
    username: response.username,
    email: response.email,
    firstName: response.firstName,
    lastName: response.lastName,
    image: response.image,
  };
}
