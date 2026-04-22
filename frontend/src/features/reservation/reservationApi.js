import { api } from "@/app/api"

export const reservationApi = api.injectEndpoints({
  endpoints: (builder) => ({
    myReservations: builder.query({
      query: () => "/reservation/my",
      providesTags: (result) =>
        result
          ? [
              ...result.map((r) => ({ type: "Reservation", id: r.id })),
              { type: "Reservation", id: "LIST" },
            ]
          : [{ type: "Reservation", id: "LIST" }],
    }),
    allReservations: builder.query({
      query: () => "/reservation/all",
      providesTags: (result) =>
        result
          ? [
              ...result.map((r) => ({ type: "Reservation", id: r.id })),
              { type: "Reservation", id: "ALL" },
            ]
          : [{ type: "Reservation", id: "ALL" }],
    }),
    getReservation: builder.query({
      query: (id) => `/reservation/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Reservation", id }],
    }),
    createReservation: builder.mutation({
      query: (body) => ({
        url: "/reservation/create",
        method: "POST",
        body,
      }),
      invalidatesTags: [
        { type: "Reservation", id: "LIST" },
        { type: "Reservation", id: "ALL" },
        { type: "Car", id: "LIST" },
      ],
    }),
    cancelReservation: builder.mutation({
      query: (id) => ({
        url: `/reservation/${id}/cancel`,
        method: "POST",
      }),
      invalidatesTags: (_r, _e, id) => [
        { type: "Reservation", id },
        { type: "Reservation", id: "LIST" },
        { type: "Reservation", id: "ALL" },
        { type: "Car", id: "LIST" },
      ],
    }),
  }),
})

export const {
  useMyReservationsQuery,
  useAllReservationsQuery,
  useGetReservationQuery,
  useCreateReservationMutation,
  useCancelReservationMutation,
} = reservationApi
