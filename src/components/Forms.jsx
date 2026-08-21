import React,{useState} from 'react'

function Forms() {
  const [text, setText] = useState('');

  return (
    <div>
        <input onChange={(e)=>setText(e.target.value)} type="text" value={text}/>
        <h1>{text}</h1>
    </div>
  )
}

export default Forms