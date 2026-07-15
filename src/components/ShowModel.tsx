import { useState } from "react"
import Modal from "./Modal"
import '../styles/ShowModal.css'

const ShowModel = () => {

  const [open, setOpen] = useState<boolean>(false);

  const closeModal = () => {
  
    setOpen(false);
  }
  
  return (
    <div >
        <button onClick={()=> setOpen(true)} className="openmodel-btn">Open Modal</button>
        {open && <Modal closeModal={closeModal}/>}

        <h1>Scrollable Page</h1>

      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <br /><br /><br /><br /><br />
      
    </div>
  )
}

export default ShowModel