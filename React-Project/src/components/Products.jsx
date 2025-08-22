import React, { useState } from 'react'

function Products({naam}) {
    const [a, b] = useState(false);
  return (
<>
    <div className='text-white'>Products {naam}</div>
      <h4 className={`${a === false ? 'text-yellow-600' : 'text-blue-600'}`}>{a === false ? 'hello' : 'hey'}</h4>
      <button onClick={()=> b(!a)}>change</button>
  
</>
  )
}

export default Products
