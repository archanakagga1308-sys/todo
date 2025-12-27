import React, { useState } from "react";

 function Count() { 
const [count, setCount] = useState(0);

return ( 
<div> 
    <h1>Event Handling</h1>
     <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}> Click Me </button> 
      </div> 
      ); 
}
export default Count;

