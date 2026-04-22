import { api } from "@/app/api"

export const carApi = api.injectEndpoints({
  endpoints: (builder) => ({
    listCars: builder.query({
      query: () => "/car/all",
      providesTags: (result) =>
        result
          ? [
              ...result.map((c) => ({ type: "Car", id: c.id })),
              { type: "Car", id: "LIST" },
            ]
          : [{ type: "Car", id: "LIST" }],
    }),
    getCar: builder.query({
      query: (id) => `/car/detail/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Car", id }],
    }),
    listAvailableCars: builder.query({
      query: ({ pickupDate, returnDate }) =>
        `/car/available?pickupDate=${encodeURIComponent(pickupDate)}&returnDate=${encodeURIComponent(returnDate)}`,
    }),
    createCar: builder.mutation({
      query: (body) => ({ url: "/car/create", method: "POST", body }),
      invalidatesTags: [{ type: "Car", id: "LIST" }],
    }),
    updateCar: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/car/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: "Car", id },
        { type: "Car", id: "LIST" },
      ],
    }),
    deleteCar: builder.mutation({
      query: (id) => ({ url: `/car/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Car", id: "LIST" }],
    }),
  }),
})

export const {
  useListCarsQuery,
  useGetCarQuery,
  useListAvailableCarsQuery,
  useCreateCarMutation,
  useUpdateCarMutation,
  useDeleteCarMutation,
} = carApi
