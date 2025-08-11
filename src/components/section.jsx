import React from 'react'

function section() {
    // react fragment- it is helps us to group multiple element without add an extra div
  return (
    <React.Fragment>
        <h1>This is Section Component</h1>
        <p>This is Some paragraph</p>
    </React.Fragment>
  )
}

export default section