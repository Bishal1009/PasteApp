import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { addToPaste, updateToPaste } from '../redux/pasteSlice';

const Home = () => {

  const [title,setTitle]=useState("");
  const [value,setValue]=useState("");
  const [searchParams,setSearchParams]=useSearchParams();
  const pasteId=searchParams.get("pasteId");
  const dispatch=useDispatch();
  const allPastes= useSelector((state)=> state.paste.pastes);

  useEffect(() => {
      if(pasteId){
        const paste = allPastes.find((p)=>p._id===pasteId);
        setTitle(paste.title);
        setValue(paste.content);
      }
    },[pasteId])

  function createPaste(){
    const paste={
      title:title,
      content:value,
      _id: pasteId ||
      Date.now().toString(36),
      createdAt: new Date().toISOString()
    }

    if(pasteId){
      //update
      dispatch(updateToPaste(paste));
    }
    else{
      //create
      dispatch(addToPaste(paste));
    }

    //after creation or updation
    setTitle('');
    setValue('');
    setSearchParams({});
  }

  return (
    <div>
      <div className='flex flex-row gap-7 place-content-between'>
      <input className='p-1 border rounded-2xl mt-2 w-[66%] pl-5' type="text" placeholder='enter title here' value={title} onChange={(e)=>setTitle(e.target.value)} />

      <button onClick={createPaste} className='p-2 border rounded-2xl mt-2'>
        {
          pasteId? "Update My Paste":"Create My Paste"
        }
      </button>
      </div>

      <div className='mt-8'>
        <textarea className="border rounded-2xl mt-4 min-w-[500px] p-4" value={value} placeholder='enter content here' onChange={(e)=>setValue(e.target.value)} rows={20}/>
      </div>
    </div>
  )
}

export default Home