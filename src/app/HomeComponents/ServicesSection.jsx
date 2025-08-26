import { collectionNameObj } from '@/lib/dbConnect';
import Image from 'next/image'
import Link from 'next/link';
import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { dbConnect } from '@/lib/dbConnect';


export default async function ServicesSection() {

    const serviceCollection = dbConnect(collectionNameObj.serviceCollection)
    const data = await serviceCollection.find({}).toArray()


    return (
        <div className='grid grid-cols-12 '>

<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni animi hic assumenda consectetur iusto, cumque odit nostrum, id eius saepe aut, deserunt eum ipsam quisquam a inventore laborum sint reprehenderit earum rem illum vero. Quo, amet impedit repellat reiciendis fugit hic provident neque, corrupti mollitia quas ipsum doloremque quibusdam laborum?</p>

            {data.map((item) => {


                return <div className='col-span-4 mx-auto ' key={item._id}>


                    <Image src={item.img} width={315} height={200}></Image>
                    <h3>{item.title}</h3>

                    <div className='flex justify-between items-center'>
                    <p>{item.price}</p>

                    <Link href={`/services/${item._id}`}>
                     <FaArrowRight/>
                    </Link>
                   
                    

                    </div>


                </div>

            })}

        </div>
    )
}
