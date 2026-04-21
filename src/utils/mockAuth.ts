import type { User, AuthTokens, ApiResponse, RegisterData } from '@/types';

const otpStore: Record<string, string> = {};

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    phone: '+919876543210',
    role: 'admin',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Regular User',
    phone: '+911234567890',
    role: 'user',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

function generateTokens(user: User): AuthTokens {
  const payload = {
    sub: user.id,
    phone: user.phone,
    exp: Math.floor(Date.now() / 1000) + 60 * 60,
    iat: Math.floor(Date.now() / 1000),
  };
  const accessToken = `mock.${btoa(JSON.stringify(payload))}.signature`;
  return { accessToken };
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockAuthService = {
  async register(userData: RegisterData): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> {
    await delay(800);
    const existing = mockUsers.find(u => u.phone === userData.phone || u.email === userData.email);
    if (existing) {
      throw { response: { status: 400, data: { success: false, message: 'User already exists', data: null } } };
    }
    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      role: 'user',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockUsers.push(newUser);
    return { success: true, message: 'Registration successful', data: { user: newUser, tokens: generateTokens(newUser) } };
  },

  async logout(): Promise<ApiResponse<null>> {
    await delay(200);
    return { success: true, message: 'Logged out successfully', data: null };
  },

  async getCurrentUser(token: string): Promise<ApiResponse<User>> {
    await delay(300);
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const user = mockUsers.find(u => u.id === payload.sub);
      if (!user) throw new Error('User not found');
      return { success: true, message: 'User fetched', data: user };
    } catch {
      throw { response: { status: 401, data: { success: false, message: 'Invalid token', data: null } } };
    }
  },

  async sendOtp(phone: string): Promise<{ success: boolean; otp: string }> {
    await delay(600);
    const otp = Math.floor(10000 + Math.random() * 90000).toString(); // 5-digit OTP
    otpStore[phone] = otp;
    console.log(`OTP for ${phone} → ${otp}`);
    return { success: true, otp };
  },

  async verifyOtp(phone: string, otp: string): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> {
    await delay(400);
    const stored = otpStore[phone];
    if (!stored || stored !== otp) {
      throw { response: { status: 401, data: { success: false, message: 'Invalid OTP', data: null } } };
    }
    delete otpStore[phone];

    // Find existing user or create a new one
    let user = mockUsers.find(u => u.phone === phone);
    if (!user) {
      user = {
        id: (mockUsers.length + 1).toString(),
        name: 'New User',
        phone,
        role: 'user',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockUsers.push(user);
    }

    return {
      success: true,
      message: 'Login successful',
      data: { user, tokens: generateTokens(user) },
    };
  },
};
