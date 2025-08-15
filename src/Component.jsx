import React, {useState} from 'react'

export default function Component() {

    const[text, setText] =useState()
    const[updated, setUpdated]= useState()

    const textOnChange = (event) => {
        setText(event.target.value)
    }

    const buttonOnClick = () =>{
        setUpdated(text)
    }
    
  return (
    <div>
        <input type="text" value={text} onChange={textOnChange} /> 
        <button onClick={buttonOnClick}>Si a todo</button>
        <p>no:{text}</p>
        <p>texto nuevo: {updated}</p>
    </div>
  )
}
