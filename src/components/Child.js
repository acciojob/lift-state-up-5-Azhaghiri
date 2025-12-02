import React, { useState } from 'react'

const Child = ({name,password}) => {
    const [nameInput, setNameInput] = useState(name);
    const [passwordInput, setPasswordInput] = useState(password);
  return (
    <div>
    <form onSubmit={(e) => {e.preventDefault()}}>
        <div>
            <label>
                Name:
                <input type="text" value={nameInput} onChange={(e)=>setNameInput(e.target.value)} placeholder='Enter name' />
            </label>
        </div>
        <div>
            <label>
                Password:
                <input type="password" value={passwordInput} onChange={(e)=>setPasswordInput(e.target.value)} placeholder='Enter password' />
            </label>
        </div>
        <button type="submit">Login</button>
    </form>
    </div>
  )
}

export default Child
