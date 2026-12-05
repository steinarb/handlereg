import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
    reducerPath: 'api',
    baseQuery: (...args) => {
        const api = args[1];
        const basename = api.getState().basename;
        return fetchBaseQuery({ baseUrl: basename + '/api' })(...args);
    },
    endpoints: (builder) => ({
        getLogintilstand: builder.query({ query: () => '/logintilstand' }),
        getOversikt: builder.query({ query: () => '/oversikt' }),
        getHandlinger: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: 0,
                getNextPageParam: (lastPage, allPages, lastPageParam) => lastPageParam + 1,
            },
            query: ({ queryArg, pageParam }) => '/handlinger/' + queryArg.toString() + '?pagenumber=' + pageParam, providesTags: ['Handlinger']
        }),
        getHandlingeralle: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: 0,
                getNextPageParam: (lastPage, allPages, lastPageParam) => lastPageParam + 1,
            },
            query: ({ pageParam }) => '/handlingeralle?pagenumber=' + pageParam, providesTags: ['Handlinger']
        }),
        getHandling: builder.query({ query: (transactionid) => `/handling/${transactionid}` }),
        getButikker: builder.query({ query: () => '/butikker' }),
        getAccounts: builder.query({ query: () => '/accounts' }),
        getFavoritter: builder.query({ query: (username) => '/favoritter?username=' + username }),
        getSumButikk: builder.query({ query: () => '/statistikk/sumbutikk', providesTags: ['Handlinger'] }),
        getHandlingerButikk: builder.query({ query: () => '/statistikk/handlingerbutikk', providesTags: ['Handlinger'] }),
        getSisteHandel: builder.query({ query: () => '/statistikk/sistehandel', providesTags: ['Handlinger'] }),
        getSumYear: builder.query({ query: () => '/statistikk/sumyear', providesTags: ['Handlinger'] }),
        getSumYearMonth: builder.query({ query: () => '/statistikk/sumyearmonth', providesTags: ['Handlinger'] }),
        postLogin: builder.mutation({ query: (body) => ({url: '/login', method: 'POST', body }) }),
        getLogout: builder.mutation({ query: () => ({url: '/logout', method: 'GET' }) }),
        putHandling: builder.mutation({ query: ({ transactionId, body }) => ({ url: `/handling/${transactionId}`, method: "PUT", body }), invalidatesTags: ['Handlinger']}),
        postNyhandling: builder.mutation({
            query: (body) => ({url: '/nyhandling', method: 'POST', body }),
            async onQueryStarted(body, { dispatch, queryFulfilled }) {
                try {
                    const { data: postNyhandlingResult } = await queryFulfilled;
                    dispatch(api.util.updateQueryData('getOversikt', undefined, () => postNyhandlingResult));
                } catch {
                    // Skip and continue
                }
            },
            invalidatesTags: ['Handlinger'],
        }),
        postEndrebutikk: builder.mutation({
            query: (body) => ({ url: '/endrebutikk', method: 'POST', body }),
            async onQueryStarted(body, { dispatch, queryFulfilled }) {
                try {
                    const { data: postEndrebutikkResult } = await queryFulfilled;
                    dispatch(api.util.updateQueryData('getButikker', undefined, () => postEndrebutikkResult));
                } catch {
                    // Skip and continue
                }
            },
        }),
        postNybutikk: builder.mutation({
            query: (body) => ({ url: '/nybutikk', method: 'POST', body }),
            async onQueryStarted(body, { dispatch, queryFulfilled }) {
                try {
                    const { data: postNybutikkResult } = await queryFulfilled;
                    dispatch(api.util.updateQueryData('getButikker', undefined, () => postNybutikkResult));
                } catch {
                    // Skip and continue
                }
            },
        }),
        postFavorittLeggtil: builder.mutation({
            query: (body) => ({ url: '/favoritt/leggtil', method: 'POST', body }),
            async onQueryStarted(body, { dispatch, queryFulfilled }) {
                try {
                    const { data: postFavorittLeggtilResult } = await queryFulfilled;
                    dispatch(api.util.updateQueryData('getFavoritter', body.brukernavn, () => postFavorittLeggtilResult));
                } catch {
                    // Skip and continue
                }
            },
        }),
        postFavorittSlett: builder.mutation({
            query: (body) => ({ url: '/favoritt/slett', method: 'POST', body }),
            async onQueryStarted(body, { dispatch, queryFulfilled }) {
                try {
                    const { data: postFavorittSlettResult } = await queryFulfilled;
                    dispatch(api.util.updateQueryData('getFavoritter', body.brukernavn, () => postFavorittSlettResult ));
                } catch {
                    // Skip and continue
                }
            },
        }),
        postFavorittBytt: builder.mutation({
            query: (body) => ({ url: '/favoritter/bytt', method: 'POST', body }),
            async onQueryStarted(body, { dispatch, queryFulfilled }) {
                try {
                    const { data: postFavorittByttResult } = await queryFulfilled;
                    dispatch(api.util.updateQueryData('getFavoritter', body.brukernavn, () => postFavorittByttResult ));
                } catch {
                    // Skip and continue
                }
            },
        }),
    }),
});

export const {
    useGetLogintilstandQuery,
    useGetOversiktQuery,
    useGetHandlingerInfiniteQuery,
    useGetHandlingeralleInfiniteQuery,
    useGetHandlingQuery,
    useGetButikkerQuery,
    useGetAccountsQuery,
    useGetFavoritterQuery,
    useGetSumButikkQuery,
    useGetHandlingerButikkQuery,
    useGetSisteHandelQuery,
    useGetSumYearQuery,
    useGetSumYearMonthQuery,
    usePostLoginMutation,
    useGetLogoutMutation,
    usePutHandlingMutation,
    usePostNyhandlingMutation,
    usePostEndrebutikkMutation,
    usePostNybutikkMutation,
    usePostFavorittLeggtilMutation,
    usePostFavorittSlettMutation,
    usePostFavorittByttMutation,
} = api;
