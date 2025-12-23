import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {
  const [quotes, setQuotes] = useState([])
  useEffect(()=>{
    fetch("https://dummyjson.com/quotes")
    .then(res=>res.json())
    .then(data=>{
      setQuotes(data.quotes.slice(0,10))
    })
    .catch(err=>console.log(err))
  },[])
  return (
    <div className='container'>
      <h1 className='heading'>Quotes list</h1>
      {quotes.map((q)=>(
        <div className="quote-card" key={q.id}>
          <p className="quote-text">“{q.quote}”</p>
            <span className="author">— {q.author}</span>
        </div>
      ))}
    </div>
  )
}

export default App
