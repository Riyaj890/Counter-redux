import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment } from '../redux/counterSlice'
import { decrement } from '../redux/counterSlice'
import { reset } from '../redux/counterSlice'
import { incrementByAmount } from '../redux/counterSlice'

const Counter = () => {
    const [amount,setAmount]= useState(0)
    const {count} =useSelector(state=>state.counterReducer)
    const dispatch =useDispatch()


    const handleIncrementAmount=()=>{
        if(amount){
            // dispatch action
            dispatch(incrementByAmount(amount))
        }
        else{
            alert("Please enter a valid amount")
        }
    }

  return (
    <div className='d-flex flex-column justify-content-center align-items-center w-50 border rounded mx-auto mt-5 '>
        <h1 className='display-1 fw-bolder mt-5'>{count}</h1><br />
        <div className='d-flex justify-content-between my-4'>
          <button onClick={()=>dispatch(decrement())} className='btn btn-warning me-5'>Decrement</button>
          <button onClick={()=>dispatch(reset())} className='btn btn-danger me-5'>Reset</button>
          <button onClick={()=>dispatch(increment())} className='btn btn-success'>Increment</button><br />
        </div>
        <div className='mt-5 mb-5 w-100 d-flex justify-content-center align-items-center'>
          <input onChange={e=>setAmount(e.target.value)} className='form-control w-75 me-5 ms-3'  type="number" placeholder='Enter the amount be be incremented'/>
          <button onClick={handleIncrementAmount} className='btn btn-primary me-3'>Increment by Amount</button>
        </div>
      </div>
  )
}

export default Counter
