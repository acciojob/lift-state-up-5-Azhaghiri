
import React, { useState } from "react";
import './../styles/App.css';
import Child from './Child';

const App = ({name, password}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div>
      {isLoggedIn ? <h1>You are logged in!</h1> : <Child name={name} password={password} />}
    </div>
  )
}

export default App
