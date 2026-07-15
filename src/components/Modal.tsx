import { useEffect } from 'react';
import '../styles/Model.css'

 interface ModelProps{

    closeModal: () => void;
}
  
const Modal = ({closeModal}: ModelProps) => {

  useEffect(() => {

      document.body.style.overflowY = "hidden";

      return () => {

         document.body.style.overflowY = "scroll";
      }
  }, [])
  
  return (
    <div >
    <div className='Modal-Wrapper' onClick={closeModal} >
    </div>    
    <div className="Modal">
        <h2>Keep Learning</h2>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deleniti doloribus iure earum cum nulla est voluptatem.</p>
        <button onClick={closeModal} className='accept-btn'>Accept</button>
    </div>
    </div>
  )
}

export default Modal