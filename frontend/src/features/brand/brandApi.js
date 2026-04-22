import { api } from "@/app/api"

export const brandApi = api.injectEndpoints({
  endpoints: (builder) => ({
    listBrands: builder.query({
      query: () => "/brand/all",
      providesTags: (result) =>
        result
          ? [
              ...result.map((b) => ({ type: "Brand", id: b.id })),
              { type: "Brand", id: "LIST" },
            ]
          : [{ type: "Brand", id: "LIST" }],
    }),
    getBrand: builder.query({
      query: (id) => `/brand/detail/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Brand", id }],
    }),
    createBrand: builder.mutation({
      query: (body) => ({ url: "/brand/create", method: "POST", body }),
      invalidatesTags: [{ type: "Brand", id: "LIST" }],
    }),
    updateBrand: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/brand/update/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: "Brand", id },
        { type: "Brand", id: "LIST" },
      ],
    }),
    deleteBrand: builder.mutation({
      query: (id) => ({ url: `/brand/delete/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Brand", id: "LIST" }],
    }),
  }),
})

export const {
  useListBrandsQuery,
  useGetBrandQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
} = brandApi
