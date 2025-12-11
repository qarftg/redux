import { createSlice } from "@reduxjs/toolkit";

export const articleSlice = createSlice({
    name: "Article",
    initialState: {
        posts: [],
        slicedPosts: [],
        photos: [],
        users: [],
        n: 3,
        colorStyle: "",
        isBigCards: false,
        sizeValue: ["basis-[30%]", "basis-[48%]"],
        colors: [
            "bg-[rgb(204,204,204)] text-[rgb(126,127,131)]",
            "bg-yellow-400  text-red-500",
            "bg-black text-white",
            "bg-cyan-400 text-green-300",
        ],
    },
    reducers: {
        setPosts: (state, { payload }) => {
            state.posts = payload;
        },
        setUsers: (state, { payload }) => {
            state.users = payload;
        },
        setPhotos: (state, { payload }) => {
            state.photos = payload;
        },
        setBtnText: (state, { payload }) => {
            state.btnText = payload;
        },
        setSlicedPosts: (state, { payload }) => {
            state.slicedPosts = payload;
        },
        setN: (state, { payload }) => {
            state.n = payload;
        },
        decrementN: (state, { payload }) => {
            state.n += payload;
        },

        incrementByAmount: (state, action) => {
            const slice = action.payload.slice(0, 6);
            state.value += action.payload;
        },
        setIsBigCards: (state, { payload }) => {
            state.isBigCards = payload;
        },
    },
});
export const {
    incrementByAmount,
    setPosts,
    setUsers,
    setPhotos,
    changeRenderingItems,
    setN,
    setSlicedPosts,
    setBtnText,
    decrementN,
    setIsBigCards,
} = articleSlice.actions;
export default articleSlice.reducer;
