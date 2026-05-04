import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchCards = createAsyncThunk('fetch/cards', async () => {
	const responce = await fetch('https://jsonplaceholder.typicode.com/users');
	return await responce.json();
});

const cardsSlice = createSlice({
	name: 'cards',
	initialState: {
		data: [],
		status: null,
	},
	reducers: {},
	extraReducers: (builder) =>
		builder
			.addCase(fetchCards.pending, (state) => {
				state.status = 'loading';
			})
			.addCase(fetchCards.fulfilled, (state, action) => {
				state.status = null;
				state.data = action.payload;
			})
			.addCase(fetchCards.rejected, (state) => {
				state.status = 'error';
			}),
});
export const cardsReducer = cardsSlice.reducer;
