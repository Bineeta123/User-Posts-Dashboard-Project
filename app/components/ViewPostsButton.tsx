'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

type Props = {
  id: number
}

const ViewPostsButton = (props:Props) => {
  const { id } = props;
const router=useRouter();
  return (
    <button onClick={()=> router.push('/users/' + id)} type="button" style={{cursor:'pointer', backgroundColor:''}}>
      View Posts
      </button>
  )
}

export default ViewPostsButton