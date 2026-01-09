import React from 'react'
import Image from 'next/image'
import navigationBtn from '@/public/icons/navigation.svg'
import { themes } from '@/app/themes'
export default function Navigation({theme,openMenu}) {
  return (
    <div className={`${theme == 'black' ? 'invert' : ''} w-screen flex flex-row gap-4 p-3`}>
            <Image   onClick={() =>{openMenu(true)}} src={navigationBtn} width={20} height={15} alt='menu' />
            <p className='font-bold py-[12px] text-2xl'>OrganiseIB</p>
    </div>
  )
}
