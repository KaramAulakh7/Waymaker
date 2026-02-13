import {
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, BaseQueryApi, FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { toast } from "sonner";
import { setLogout } from "./slices/auth.slice";

const baseQuery = fetchBaseQuery({
  baseUrl:
    `${import.meta.env.VITE_API_URL}` + `${import.meta.env.VITE_API_VERSION}`,
  prepareHeaders: (
    headers: Headers,
    api: Pick<
      BaseQueryApi,
      "getState" | "endpoint" | "extra" | "type" | "forced"
    >
  ): Headers => {
    const token = (api.getState() as AuthState).auth.token;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
      // headers.set("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone);
      headers.set("x-language", localStorage.getItem("i18nextLng") || "uz");
    }
    return headers;
  },
  timeout: 40000,
});
const baseQueryInterceptor: BaseQueryFn<any, unknown, FetchBaseQueryError, {}> = async (args, api, options) => {
  const location = window.location.href;
  const segments = location.split("/").filter(Boolean);
  const secondLast = segments[segments.length - 2];

  const result = await baseQuery(args, api, options);
  console.log("Result in base query", result);

  if (result.error?.status == 401) {
    api.dispatch(setLogout());
  }
  if (result.error?.status == 403) {
    api.dispatch(setLogout());
  }
  if ((result?.data as { isSuccess: boolean })?.isSuccess) {
    return result;
    //  toast.success((result.error?.data as { message: string }).message);
  } else if (result?.error?.data) {
    if (secondLast === "patients") return result;
    toast.error((result.error?.data as { message: string }).message);
  } else if (result?.data instanceof Blob) {
    console.log("It is Blob");
    return result;
  } else {
    toast.error((result.data as { message: string }).message);
  }
  return result;
};
export const GenericApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryInterceptor,
  endpoints: () => ({}),
  tagTypes: [
    "Auth",
    "dashboard",
    "users",
  ],
});
type AuthState = {
  auth: {
    token: string;
  };
};
