import { collectionNameObj, dbConnect } from '@/lib/dbConnect'
import { ObjectId } from 'mongodb'
import Image from 'next/image'
import React from 'react'

export default async function ServiceDetails({ params }) {
  const p = await params
  const res = await fetch (`http://localhost:3000/api/services/${p.id}`)
  const data = await res.json()
  console.log(data);
  return (
    <div>

      <section className='flex justify-center'>
        <figure className=' relative'>
          <Image src={'/assets/images/checkout/checkout.png'} width={1137} height={300}></Image>

          <div className='gradient-bg absolute w-full h-full border-2 top-0'>
            <div className='w-full h-full text-center pt-30' >
              <h2 className='font-bold text-4xl text-white'>Service Details</h2>

            </div>

          </div>
        </figure>

      </section>

      {p.id}

      <p>{JSON.stringify(data)}</p>
    </div>

  )
}
