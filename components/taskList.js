import { useState } from 'react'
import Image from 'next/image'
import notImage from '@/public/icons/alarm.svg'
import share from '@/public/icons/share.svg'
import schedule from '@/public/icons/schedule.svg'
import { Tooltip, Button } from "@nextui-org/react";
import complete from '@/public/icons/complete.svg'
import { makeCompleteTask } from '@/lib/actions/user.actions'
import { themes } from '@/app/themes'
import Loading from './Loading'
export default function TaskList({ theme, task, openDetail, openShare, openNotification, isComplete }) {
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
    if (isLoading) {
        return <Loading />
    }
    else {
        return (
            <>
                {
                    (isComplete || task.sname != "Complete") &&
                    <div style={theme !== 'yellow' ? {} : { background: task.bcolor }} onClick={() => { openDetail(task) }} className={`${themes[theme].task} cursor-pointer w-full flex flex-row  rounded-md py-2 max-lg:hidden px-2`}>
                        <div className='w-[150px] '>
                            <p
                                onClick={() => { openDetail(task) }}
                                className={`${theme == 'black' && 'text-white'} elipses w-[150px]  cursor-pointer text-lg font-semibold`}
                            >
                                {task.title}
                            </p>
                        </div>

                        <div className='flex flex-row gap-2  items-start  w-[25%] mr-2 m-auto '>
                            {!flag && <div style={{ backgroundColor: task.scolor }} className='elipses w-[50%] text-center text-base text-white whitespace-nowrap font-medium rounded-md p-[5px]  '>
                                {task.sname}
                            </div>}
                            {flag && <div style={{ backgroundColor: task.scolor }} className='elipses w-[50%] text-center text-base text-white whitespace-nowrap font-medium rounded-md p-[5px] '>
                                {task.sname}
                            </div>}

                            <div style={{ backgroundColor: task.pcolor }} className='text-white w-[50%] text-center elipses  text-base font-medium rounded-md  py-1  whitespace-nowrap'>{task.pname}</div>

                        </div>
                        <div className='elipses bg-white rounded-md  min-w-[110px] font-medium text-base py-1  justify-start text-center'>
                            {task.tname}
                        </div>
                        <div className='w-[18%] elipses  flex justify-center text-center m-auto  font-medium text-base'>

                            <div className='bg-white elipses py-1 pl-2  w-[100%] rounded-md '>  {task.subname}</div>
                        </div>
                        <div className='flex flex-row gap-2 elipses bg-white rounded-md  py-1 w-[15%] mr-1 justify-center m-auto'>
                            <Image src={schedule} width={15} height={15} alt='date'></Image>
                            <p className='text-base  font-medium '>
                                {task.due_date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ',' + task.due_date.getFullYear()}
                            </p>
                        </div>
                        <div className='flex flex-row gap-3 justify-end w-[10%]'>
                            <Tooltip key={"success"} content={task.sname === "Complete" ? "Completed" : "Mark as Completed"} showArrow={true} className={`bg-yellow-500 text-sm rounded text-white px-1 ${task.sname === "Complete" ? "cursor-not-allowed" : "cursor-pointer"}`}>
                                <Button>
                                    <Image
                                        style={{ width: '100%', height: 'auto' }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // Check if the task is not already complete before calling markComplete
                                            if (task.sname !== "Complete") {
                                                markComplete();
                                            }
                                        }}
                                        className={`cursor-pointer`}
                                        src={complete}
                                        width={15}
                                        height={15}
                                        alt='complete'
                                    ></Image>
                                </Button>
                            </Tooltip>
                            <Image onClick={(e) => { e.stopPropagation(); openNotification(task) }} className={`${theme == 'black' && 'invert'} cursor-pointer`} src={notImage} width={22} height={22} alt='notification'></Image>
                            <Image onClick={(e) => { e.stopPropagation(); openShare(task) }} className={`${theme == 'black' && 'invert'} cursor-pointer`} src={share} width={22} height={22} alt='share'></Image>

                        </div>
                    </div>
                }
            </>
        )
    }
}
