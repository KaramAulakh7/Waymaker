import { GenericApi } from "../state/api";
import { setLogout, setToken, setUser } from "../state/slices/auth.slice";

const onLoginStarted = async (_: any, { dispatch, queryFulfilled }: { dispatch: any; queryFulfilled: Promise<any> }) => {
  try {
    const { data } = await queryFulfilled;
    console.log(data, "the data in the query");
    
    // Handle different response structures
    let token = null;
    if (data?.data?.session?.accessToken) {
      token = data.data.session.accessToken;
    } else if (data?.data?.accessToken) {
      token = data.data.accessToken;
    } else if (data?.accessToken) {
      token = data.accessToken;
    }
    
    console.log(token, "extracted token");
    
    if (token) {
      dispatch(setToken(token));
      dispatch(
        setUser({
          accessToken: token,
          user: data.data || data,
        })
      );
    }
  } catch (_error) {
    console.error("Login error:", _error);
  }
};
export const authApi = GenericApi.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation({
      query: (values) => {
        return {
          url: "auths/login",
          method: "POST",
          body: values,
        };
      },
      onQueryStarted: onLoginStarted,
      invalidatesTags: ["Auth"],
    }),
    // Forgot Password
    forgotPassword: builder.mutation({
      query: (values) => ({
        url: "auths/forgotPassword",
        method: "POST",
        body: values,
      }),
      // onQueryStarted: onLoginStarted,
    }),
    updateProfile: builder.mutation({
      query: (values: { id: string; data: object }) => ({
        url: `users/${values.id}`,
        method: "PUT",
        body: values.data,
      }),
    }),
    // register
    register: builder.mutation({
      query: (values) => ({
        url: "auths/register/email",
        method: "POST",
        body: values,
      }),
      onQueryStarted: onLoginStarted,
      invalidatesTags: ["Auth"],
    }),
    // Verify OTP
    verifyCode: builder.mutation({
      query: (values) => ({
        url: "auths/verifyOTP",
        method: "POST",
        body: values,
      }),
    }),
    resendCode: builder.mutation({
      query: (values) => ({
        url: "auths/resendOtp",
        method: "POST",
        body: values,
      }),
    }),
    registerVerifyCode: builder.mutation({
      query: (values) => ({
        url: "auths/verify/OTP",
        method: "POST",
        body: values,
      }),
    }),
    // Reset Password
    resetPassword: builder.mutation({
      query: ({ id, values }: { id: string | undefined; values: any }) => ({
        url: `auths/resetPassword/${id}`,
        method: "PUT",
        body: values,
      }),
    }),
    // Reset Password
    verifyAccount: builder.mutation({
      query: (values) => ({
        url: `auths/getOtp`,
        method: "POST",
        body: values,
      }),
    }),
    changePassword: builder.mutation({
      query: (data) => ({
        url: `auths/updatePassword/${data.id}`,
        method: "PUT",
        body: {
          ...data.values,
          userId: data.id,
        },
      }),
    }),
  
    logout: builder.mutation({
      query: (userId) => ({
        url: `auths/logout/${userId}`,
        method: "PUT",
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(setLogout());
          setTimeout(() => {
            dispatch(GenericApi.util.resetApiState());
          }, 1000);
        } catch (error) {
          console.error(error);
        }
      },
    }),

    socialLogin: builder.mutation({
      query: (values) => {
        return {
          url: "auths/socialLogin",
          method: "POST",
          body: values,
        };
      },
      onQueryStarted: onLoginStarted,
    }),

    updatePassword: builder.mutation({
      query: (values) => ({
        url: `auths/updatePassword`,
        method: "POST",
        body: values,
      }),
    }),
  }),
  overrideExisting: true,
});
export const {
  useLoginMutation,
  useRegisterVerifyCodeMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useSocialLoginMutation,
  useVerifyAccountMutation,
  useUpdateProfileMutation,
  useVerifyCodeMutation,
  useResendCodeMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useLogoutMutation,
  useUpdatePasswordMutation,
} = authApi;
