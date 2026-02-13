
import Endpoints from "../components/constants/Endpoints";
import { GenericApi } from "../state/api";


export const userApi = GenericApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUser: builder.query({
      query: ({
        page,
        pageSize,
        search,
        sortOrder,
        status,
        sort,
        serverPaging,
      }) => {
        const params = new URLSearchParams();
        if (page) params.append("pageNo", page.toString());
        if (pageSize) params.append("pageSize", pageSize.toString());
        if (search) params.append("search", search);
        if (sortOrder) params.append("sortOrder", sortOrder);
        if (status) params.append("status", status);
        if (sort) params.append("sort", sort);
        if (serverPaging) params.append("serverPaging", serverPaging);
        params.append("role", "user");
        return `/users?${params.toString()}`;
      },
      providesTags: ["users"],
    }),

    deleteUser: builder.mutation({
      query: (deletedId) => {
        return {
          url: `${Endpoints.USERS}/${deletedId}`,
          method: "DELETE",
        };
      },
      invalidatesTags: (_result, _error, id) => [{ type: "users", id }],
    }),

    addUser: builder.mutation({
      query: (values) => {
        return {
          url: `/users`,
          method: "POST",
          body: values,
        };
      },

      invalidatesTags: ["users"],
    }),

    updateUser: builder.mutation({
      query: ({ id, values }) => {
        return {
          url: `/users/${id}`,
          method: "put",
          body: values,
        };
      },

      invalidatesTags: ["users"],
    }),

    getUserById: builder.query({
      query: (id) => `/users/${id}`,
      providesTags: ["users"],
    }),

    getAllExportUser: builder.query<Blob, void>({
      query: () => ({
        url: `/users/export/excel`,
        method: "GET",
        responseHandler: async (response: Response) => {
          if (!response.ok) {
            const error = await response.json();
            throw { status: response.status, data: error };
          }
          return await response.blob();
        },
      }),
      providesTags: ["users"],
    }),
  }),
});

export const {
  useGetAllUserQuery,
  useDeleteUserMutation,
  useAddUserMutation,
  useUpdateUserMutation,
  useGetUserByIdQuery,
  useGetAllExportUserQuery,
  useLazyGetAllExportUserQuery,
} = userApi;
