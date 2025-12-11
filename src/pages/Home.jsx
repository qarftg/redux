import React, { useEffect, useState } from "react";
import API from "../utils/api";
import { useDispatch, useSelector } from "react-redux";
import {
    setPosts,
    setN,
    setSlicedPosts,
    decrementN,
    setIsBigCards,
} from "../slices/ArticleSlice";
import postBackup from "../backups/postsBackup";
import Product from "./Product";
import { current } from "@reduxjs/toolkit";
const count = 20;
export default function Home() {
    const dispatch = useDispatch();
    const { posts, n, slicedPosts, isBigCards, colors, sizeValue } =
        useSelector(({ article }) => article);
    const [isShowMore, setShowMore] = useState(true);
    const [currentSize, setCurrentSize] = useState(0);
    const [currentDecrement, setCurrentDecrement] = useState(3);
    useEffect(() => {
        async function fetchData() {
            const responce = await API.getPosts();
            if (!responce) {
                return;
            } else {
                dispatch(setPosts(responce.slice(0, count)));
                dispatch(setSlicedPosts(responce.slice(0, 3)));
            }
        }

        dispatch(setPosts(postBackup.slice(0, count)));
        dispatch(setSlicedPosts(postBackup.slice(0, 3)));
        fetchData();
    }, []);

    useEffect(() => {
        if (slicedPosts.length >= count) {
            setShowMore(false);
        } else {
            setShowMore(true);
        }
    }, [slicedPosts]);
    function slicePosts() {
        if (slicedPosts.length >= count) {
            setShowMore(false);
            dispatch(setSlicedPosts(posts.slice(0, currentDecrement)));

            // dispatch(setN(currentDecrement + 2));
            // if (isBigCards) {
            // }
        } else {
            setShowMore(true);
            // dispatch(setN(currentDecrement));
            console.log(n);
            dispatch(setSlicedPosts(posts.slice(0, n)));
            dispatch(decrementN(currentDecrement));
            // if (!isBigCards) {
            // }
        }
    }
    useEffect(() => {
        !isBigCards ? setCurrentDecrement(3) : setCurrentDecrement(2);
        if (isBigCards && slicedPosts.length === 3) {
            dispatch(setSlicedPosts(posts.slice(0, 2)));
        }
        console.log(currentDecrement);
    }, [isBigCards]);
    return (
        <>
            <div className="flex justify-center items-center h-full ">
                <div className="flex flex-col h-full items-center w-[90%] gap-2">
                    <div className=""></div>
                    <div className="flex justify-between w-[80%] gap-5">
                        <h2 className="font-bold text-[32px]">Article List</h2>
                        <div className="flex gap-2">
                            <button
                                onClick={() => {
                                    dispatch(setIsBigCards(!isBigCards));
                                    setCurrentSize(
                                        (currentSize + 1) % sizeValue.length
                                    );
                                    dispatch(
                                        setSlicedPosts(
                                            posts.slice(0, currentDecrement)
                                        )
                                    );
                                }}
                                className="bg-blue-500 text-white flex justify-center items-center px-4"
                            >
                                {!isBigCards
                                    ? "Make Big Cards"
                                    : "Make Small Cards"}
                            </button>
                            <button className="bg-blue-500 text-white flex justify-center items-center px-4">
                                Add Articles
                            </button>
                        </div>
                    </div>
                    <div className="flex justify-center items-center h-full">
                        <div className="flex flex-col  h-full items-center w-[80%]">
                            <div className="flex flex-wrap items-center justify-center gap-5 w-full h-full">
                                {slicedPosts.map((el) => (
                                    <Product
                                        key={el.id}
                                        sizeValue={sizeValue}
                                        currentSize={currentSize}
                                        colors={colors}
                                        item={el}
                                    />
                                ))}
                                <div className="w-full justify-center flex h-auto">
                                    <button
                                        className="cursor-pointer"
                                        onClick={() => slicePosts()}
                                    >
                                        {isShowMore ? "Show More" : "Hide All"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
