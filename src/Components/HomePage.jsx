import React from 'react'
import { FaAngleDown } from "react-icons/fa";
import { FaArrowUpFromBracket } from "react-icons/fa6";
import { BsThreeDots } from "react-icons/bs";
import { AiOutlineUserAdd } from "react-icons/ai";
import { IoChatbubbleOutline } from "react-icons/io5";
import { FaPlus } from "react-icons/fa6";
import { FaMicrophone } from "react-icons/fa6";
import { RiVoiceprintLine } from "react-icons/ri";
import chatgptImg from '../../public/assets/chatgpt-logo-transparent-background-free-png.webp';
import { SlNote } from "react-icons/sl";
import { IoSearchOutline } from "react-icons/io5";
import { BsImages } from "react-icons/bs";


function HomePage() {

    return (
        <>
            <div className='w-full h-screen flex'>
                <div className='w-[5%] h-full flex flex-col items-center border-r-1 border-gray-700 bg-gray-900 p-2'>
                    <div className='w-full h-[7%] flex justify-center items-center'>
                        <img src={chatgptImg} alt="no image"
                        className='w-[45%] bg-white rounded-full cursor-pointer'/>
                    </div>
                    <div className='w-full flex flex-col items-center p-3 text-medium text-white mt-4'>
                        <SlNote className='cursor-pointer hover:bg-gray-700'/>
                    </div>
                    <div className='w-full flex flex-col items-center p-2 text-lg text-white'>
                        <IoSearchOutline className='cursor-pointer hover:bg-gray-700'/>
                    </div>
                    <div className='w-full flex flex-col items-center p-2 text-lg text-white'>
                        <BsImages className='cursor-pointer hover:bg-gray-700'/>
                    </div>
                    <div>

                    </div>
                </div>
                <div className='w-[95%] flex-1 flex flex-col bg-gray-900 text-white p-2'>
                    <div className='flex justify-between p-2'>
                        <span className='flex items-center gap-1 cursor-pointer hover:bg-gray-700 rounded'>
                            <p className='text-xl font-semibold'>ChatGPT</p>
                            <FaAngleDown />
                        </span>
                        <span className='flex items-center gap-4'>
                            <AiOutlineUserAdd className='text-xl cursor-pointer hover:bg-gray-700 rounded-full'/>
                            <IoChatbubbleOutline className='text-xl cursor-pointer hover:bg-gray-700 rounded-full'/>
                        </span>
                    </div>
                    <div className='flex flex-col flex-1 pt-37 gap-12'>
                        <span className='text-center text-3xl'>What can I help with?</span>
                        <span className='flex justify-center items-center relative'>
                            <FaPlus className='absolute left-81 cursor-pointer hover:bg-gray-400 rounded-full'/>
                            <input type="text" 
                            className='w-[55%] bg-gray-500 focus:outline-none rounded-full p-4 pl-12'
                            placeholder='Ask anything'
                            />
                            <FaMicrophone className='absolute right-91 text-lg cursor-pointer hover:bg-gray-300 rounded-full'/>
                            <RiVoiceprintLine className='p-2 absolute right-78 bg-white text-4xl text-black rounded-full cursor-pointer hover:bg-gray-300'/>
                        </span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomePage