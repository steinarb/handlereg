import { createSlice } from '@reduxjs/toolkit';

const valgtHandlingSlice = createSlice({
    name: 'valgtHandling',
    initialState: null,
    reducers: {
        velgHandling: (_,action) => action.payload,
        blankUtValgtHandling: () => null,
    },
});

export const { velgHandling, blankUtValgtHandling } = valgtHandlingSlice.actions;
export default valgtHandlingSlice.reducer;
