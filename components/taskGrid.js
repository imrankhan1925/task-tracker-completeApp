import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import notImage from '@/public/icons/alarm.svg'
import share from '@/public/icons/share.svg'
import schedule from '@/public/icons/schedule.svg'
import edit from '@/public/icons/pencil.svg'
import complete from '@/public/icons/complete.svg'
import { Tooltip, Button } from "@nextui-org/react";
import { makeCompleteTask } from '@/lib/actions/user.actions'
import Loading from './Loading'
import { themes } from '@/app/themes'
export default function TaskGrid({ theme, task, openDetail, openShare, openNotification, isComplete }) {
    const [flag, setflag] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    async function markComplete() {

        task.sname = "Complete",
            task.scolor = "#32bd50",
            setIsLoading(true);
        setflag(false);
        await makeCompleteTask(task);
        const timeoutId = setTimeout(() => {
            setIsLoading(false);
        }, 0.001);

        return () => clearTimeout(timeoutId);

    }
    // Attach the click event handler to the element
    if (isLoading) {
        return <Loading />
    }
    else {
        return (
            <>
                {(isComplete || task.sname != "Complete") &&

                    <div
                        onClick={() => { openDetail(task) }}
                        style={theme !== 'yellow' ? {} : { background: task.bcolor }} // Only apply inline style when theme is yellow
                        className={` ${themes[theme].task} cursor-pointer min-w-[280px] max-w-[280px] p-5 flex flex-col gap-4 rounded-md`}
                    >
                        <div className='flex flex-row justify-between'>
                            <span onClick={() => { openDetail(task) }} className={` ${theme == 'black' && 'text-white'} elipses w-[60%]  cursor-pointer whitespace-nowrap text-2xl font-semibold`}>
                                {/* {task.title.length > 12 ? `${task.title.slice(0, 11)}...` : task.title} */}
                                {task.title}
                            </span>

                            <div className='flex flex-row gap-2 pl-1'>
                                <Tooltip key={"success"} content={task.sname === "Complete" ? "Completed" : "Mark as Completed"} showArrow={true} className={`bg-white text-sm rounded text-black px-1 ${task.sname === "Complete" ? "cursor-not-allowed" : "cursor-pointer"}`}>
                                    <Image
                                        style={{ width: '100%', height: 'auto' }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // Check if the task is not already Complete before calling markComplete
                                            if (task.sname !== "Complete") {
                                                markComplete(); task.sname = "Complete"; setflag(false);
                                            }
                                        }}
                                        className={`cursor-pointer ${task.sname === "Complete" ? "" : ""}`}
                                        src={complete}
                                        width={15}
                                        height={15}
                                        alt='complete'
                                    ></Image>
                                </Tooltip>


                                <Image style={{ width: '100%', height: 'auto' }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        openNotification(task)
                                    }}
                                    className={`${theme == 'black' && 'invert'} cursor-pointer`} src={notImage} width={22} height={22} alt='notification'></Image>
                                <Image style={{ width: 'auto', height: '80%' }}
                                    onClick={(e) => { e.stopPropagation(); openShare(task) }} className={`${theme == 'black' && 'invert'} cursor-pointer mr-2`} src={share} width={22} height={22} alt='share'></Image>
                            </div>
                        </div>
                        <div className='w-fit flex flex-row gap-3 bg-white p-2 rounded-md'>
                            <Image style={{ width: 'auto', height: '100%', marginTop: '5px' }}
                                src={schedule} width={15} height={15} alt='date'></Image>
                            <p className='text-base  font-medium'>
                                {task.due_date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ',' + task.due_date.getFullYear()}
                            </p>
                        </div>
                        <div className='flex justify-start gap-3 text-center '>
                            <div className=' bg-white flex flex-row gap-4 rounded-md  flex-wrap justify-center'>
                                <div className='elipses w-[120px] px-1 font-medium text-base  py-2  justify-start text-center'>
                                    {task.subname}
                                </div>
                            </div>

                            <div className=' bg-white flex flex-row gap-4 rounded-md  flex-wrap justify-center'>
                                <div className='elipses w-[110px] font-medium text-base py-2  justify-start text-center px-1'>
                                    {task.typeOther ? task.typeOther : task.tname}
                                </div>
                            </div>


                        </div>

                        <div className='flex flex-row  gap-[10px]'>
                            {!flag && <div style={{ backgroundColor: task.scolor }} className='elipses text-base text-white whitespace-nowrap font-medium rounded-md p-[5px] px-4 '>
                                {task.sname}
                            </div>}
                            {flag && <div style={{ backgroundColor: task.scolor }} className='elipses text-base text-white whitespace-nowrap font-medium rounded-md p-[5px] px-4 '>
                                {task.sname}
                            </div>}
                            <div style={{ backgroundColor: task.pcolor }} className='elipses text-center w-[110px] text-base whitespace-nowrap text-white font-medium rounded-md p-[5px] px-4 '>{task.pname}</div>

                        </div>
                    </div>
                }
            </>
        )
    }
}
