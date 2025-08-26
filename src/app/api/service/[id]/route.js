import { NextResponse } from "next/server"

export const GET = async ( req, {params}) =>{
    const p = await params
  const serviceCollection = dbConnect(collectionNameObj.serviceCollection)
  const data = await serviceCollection.findOne({ _id: new ObjectId(p.id) })

  return NextResponse.json(data)
}