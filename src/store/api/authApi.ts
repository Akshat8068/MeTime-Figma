import { apiSlice } from './apiSlice';
import type { User, AuthTokens, RegisterData, ApiResponse } from '@/types';
import { mockAuthService } from '@/utils/mockAuth';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

function toFetchError(error: unknown): FetchBaseQueryError {
  const err = error as { response?: { data?: unknown; status?: number } };
  return {
    status: err.response?.status ?? 400,
    data: err.response?.data ?? { message: 'Something went wrong' },
  };
}

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    sendOtp: builder.mutation<{ success: boolean; otp: string }, string>({
      queryFn: async (phone) => {
        try {
          const data = await mockAuthService.sendOtp(phone);
          return { data };
        } catch (error) {
          return { error: toFetchError(error) };
        }
      },
    }),

    register: builder.mutation<ApiResponse<{ user: User; tokens: AuthTokens }>, RegisterData>({
      queryFn: async (userData) => {
        try {
          const data = await mockAuthService.register(userData);
          return { data };
        } catch (error) {
          return { error: toFetchError(error) };
        }
      },
      invalidatesTags: ['Auth'],
    }),

    logout: builder.mutation<ApiResponse<null>, void>({
      queryFn: async () => {
        try {
          const data = await mockAuthService.logout();
          return { data };
        } catch (error) {
          return { error: toFetchError(error) };
        }
      },
      invalidatesTags: ['Auth'],
    }),

    getCurrentUser: builder.query<ApiResponse<User>, string>({
      queryFn: async (token) => {
        try {
          const data = await mockAuthService.getCurrentUser(token);
          return { data };
        } catch (error) {
          return { error: toFetchError(error) };
        }
      },
      providesTags: ['Auth'],
    }),
  }),
});

export const {
  useSendOtpMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
} = authApi;
