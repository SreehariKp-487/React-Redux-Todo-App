import React, { useState } from 'react'

function task6(props) {

  return (
    <div>
        {props.isBirthday ? (<h2>"Happy Birthday, {props.name}!"</h2>):
         (<h2>"Hello, {props.name}!"</h2>)}
    </div>
  )
}

export default task6