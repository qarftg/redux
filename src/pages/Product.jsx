import React, { useState } from "react";

export default function Product({ item, sizeValue, currentSize, colors }) {
    const [currentCount, setCurrentCount] = useState(0);

    return (
        <div
            className={`flex ${sizeValue[currentSize]} flex-1 h-[28%]  justify-center items-center ${colors[currentCount]}`}
        >
            <div className="flex flex-col w-[90%] h-[70%] justify-around ">
                <div className="h-[70%]">
                    <div className="line-clamp-1 font-bold text-[32px] w-[60%]">
                        {item.title}
                    </div>
                    <div className="line-clamp-3 w-[70%]">{item.body}</div>
                </div>
                <div className="flex w-[40%] h-[17%] border border-[rgb(126,127,131)] rounded-sm">
                    <div className="border-r border-[rgb(126,127,131)] w-[30%] flex justify-center items-center">
                        View
                    </div>
                    <div
                        onClick={() =>
                            setCurrentCount((currentCount + 1) % colors.length)
                        }
                        className="w-[70%] flex justify-center items-center select-none cursor-pointer"
                    >
                        Change Color
                    </div>
                </div>
            </div>
        </div>
    );
}
