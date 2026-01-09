import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { themes } from '@/app/themes';
export default function ShareTaskGrid({theme, task,deleteItem, openDetail,index }) {
    const [flag, setflag] = useState(true);

    return (
        <>
            {
                flag ? (
                    <div style={theme !== 'yellow' ? {} : { background: task.bcolor }}   
                    onClick={() => { openDetail(task) }}
                     className={`${themes[theme].task} cursor-pointer  border min-w-[280px] max-w-[290px] p-5 flex flex-col  gap-4 rounded-md`}>
                        <div className='flex flex-row justify-between'>
                            <span  className={` ${theme == 'black' && 'text-white'} cursor-pointer text-2xl font-semibold`}>
                                {task.title.length > 12 ? `${task.title.slice(0, 11)}...` : task.title}
                            </span>

                            <div onClick={(e)=>{e.stopPropagation();deleteItem(task,index)}} className={`${theme == 'black' ? 'invert' : ''} w-fit cursor-pointer`}>
                                {/* <Image onClick={()=>{openNotification(task)}} className=' cursor-pointer' src={notImage} width={22} height={22} alt='notification'></Image> */}
                                <span>X</span>
                            </div>
                        </div>
                        <div className='w-full flex flex-row gap-3'>
                            {/* <Image src={schedule} width={15} height={15} alt='date'></Image> */}
                            <p className='text-base px-3 p-1 bg-white  font-medium rounded'>
                                {task.shareWith}
                            </p>
                            <div className=' elipses  text-base bg-white px-2 p-1 text-black font-medium rounded-md p-[5px] px-4 whitespace-nowrap'>
                        {task.due_date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ',' + task.due_date.getFullYear()}

                            </div>
                        </div>
                        <div className='flex justify-center text-center '>
                            <div className='w-full bg-white flex flex-row gap-4 rounded-md  flex-wrap justify-start'>
                                <div className='min-w-[78px]  max-w-fit   px-2 py-2  justify-start text-center'>
                                    {task.subname}
                                </div>


                            </div>
                        </div>
                        <div className='flex flex-row gap-4'>
                            <div style={{ backgroundColor: task.pcolor }} className=' elipses text-base text-white font-medium rounded-md p-[5px] px-4 elispses whitespace-nowrap'>{task.pname}</div>
                 
                        </div>
                    </div>
                ) : ''}
        </>
    )
}
