export interface AuthUserDto {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponseDto {
  accessToken: string;
  user: AuthUserDto;
}

