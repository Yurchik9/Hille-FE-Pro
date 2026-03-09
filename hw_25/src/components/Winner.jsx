import React from 'react'

function Winner({ winner }) {
  if (winner.count === 0) {
    return <p>No votes</p>
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>Result:</h2>
      <p>Winner:</p>
      <div style={{ fontSize: '50px' }}>{winner.symbol}</div>
      <p>Votes: {winner.count}</p>
    </div>
  )
}
export default Winner