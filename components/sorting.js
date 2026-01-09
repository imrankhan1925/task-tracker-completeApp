import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import list from '@/public/icons/list.svg'
import grid from '@/public/icons/grid.svg'
import DropdownMenu from './dropDownMenu'
import { destroyCookie, parseCookies, setCookie } from 'nookies';
import { themes } from '@/app/themes'
export default function Sorting({ name, gridview, setgridview, selectedpriority, Setselectedpriority, priorities, selectedstatus, Setselectedstatus, allstatuses, sortbydate, isComplete, theme }) {
    const [dateOption, setDateOption] = useState([{ name: 'Due Later First', color: 'orange' }, { name: 'Due Soon First', color: 'green' }]);
    const [selectedDateOption, setSelectedDateOption] = useState({ name: 'Sort by Date', color: '#F6F6F6' });

    useEffect(() => {
        if (selectedDateOption.name != "Sort by Date") {
            sortbydate(selectedDateOption.name);
        }
    }, [selectedDateOption]);

    useEffect(() => {
        if (selectedDateOption.name != 'Sort by Date') {
            if (selectedpriority.name === 'Sort by Priority') {

            }
            else {
                setSelectedDateOption({ name: 'Sort by Date', color: '#F6F6F6' });
            }
        }
    }, [selectedpriority]);

    return (
        <div className='my-5 flex flex-row flex-wrap gap-3 justify-between max-lg:flex-col'>
            <div className={` 0 font-semibold text-3xl py-2 rounded-md ${themes[theme].text}`}>
                {name}
            </div>
            <div className='flex flex-row flex-wrap gap-3 items-center'>
                <div className='  cursor-pointer h-fit rounded-md text-base font-medium min-w-[163px] '>
                    <DropdownMenu statusColors={["jkff"]} heading={''} selectedvalue={selectedpriority} SetselectedValue={Setselectedpriority} statuses={priorities} />
                </div>
                {!isComplete && <div className='  cursor-pointer h-fit rounded-md text-base font-medium min-w-[163px]'>
                    <DropdownMenu statusColors={["jkff"]} heading={''} selectedvalue={selectedstatus} SetselectedValue={Setselectedstatus} statuses={allstatuses} />
                </div>}
                <div className='cursor-pointer h-fit rounded-md text-base font-medium min-w-[163px]'>
                    <DropdownMenu statusColors={["jkff"]} heading={''} selectedvalue={selectedDateOption} SetselectedValue={setSelectedDateOption} statuses={dateOption} />
                </div>
                <div onClick={() => { setgridview(false) }} className={`cursor-pointer flex flex-row  justify-around  w-[100px] max-xl:hidden ${gridview ? 'bg-[#F6F6F6] rounded-md' : ' pl-9 '}`}>
                    <div className={`${gridview ? 'p-2' : `p-2 ${themes[theme].buttonBg} rounded-md`} `}>
                        <Image className={`${gridview ? '' : 'invert'} `} src={list} width={21} height={21} alt='list'></Image>
                    </div>
                    <span className={`${gridview ? 'p-2' : 'hidden'}`}>List</span>
                </div>
                <div onClick={() => { setgridview(true) }} className={` cursor-pointer  flex flex-row justify-around  w-[100px] max-xl:hidden ${gridview ? 'justify-center' : 'bg-[#F6F6F6] rounded-md '}`}>
                    <div className={`${gridview ? `p-2 ${themes[theme].buttonBg} rounded-md` : 'p-2'} `} >  <Image className={`${gridview ? 'invert' : ''} `} src={grid} width={19} height={19} alt='grid'></Image></div>
                    <span className={`${gridview ? 'hidden' : 'p-2'} `}>Grid</span>
                </div>
            </div>
        </div>
    )
}
