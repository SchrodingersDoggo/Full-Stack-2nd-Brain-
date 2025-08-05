import '../App.css'
import { PlusIcon } from '../assets/icons/PlusIcon'
import { ShareIcon } from '../assets/icons/ShareIcon'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CreateComponentModal } from '../components/CreateContentModal'
import { useState } from 'react'
import { Sidebar } from '../components/Sidebar'
import { useContent } from '../Hooks/useContents'


export function Dashboard() {
  const [modalOpen, setModalOpen]=useState(false);
  const contents = useContent();
  return (
    <>
    <Sidebar/>
    <div className='p-4 ml-72 min-h-screen bg-gray-100 '>
      <CreateComponentModal open={modalOpen} OnClose={()=>{
        setModalOpen(false);
      }}/>
      <div className='flex justify-end pt-2'>
        <Button onClick={()=>{
          setModalOpen(true)
        }} variant="primary" text='Add Content' startIcon={<PlusIcon/>}></Button>
        <Button variant="secondary" text='Share Brain' startIcon={<ShareIcon/>}></Button>
      </div>
      <div className='flex gap-6 flex-wrap'>
        <Card type="YouTube" link="https://www.youtube.com/watch?v=j0dQphPpJj4" title='First Tweet'/>
        
        {contents.map(({type, link, title }) =><Card 
        type={type} 
        link={link} 
        title={title}/>)}
      </div>
    </div>
    </>
  )
}


