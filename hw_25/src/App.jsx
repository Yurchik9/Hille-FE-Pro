import React, { useState } from 'react'
import EmojiContainer from './components/EmojiContainer'
import Winner from './components/Winner'

const EmojisArray = [
  { id: 1, symbol: '😀', count: 0 },
  { id: 2, symbol: '😊', count: 0 },
  { id: 3, symbol: '😎', count: 0 },
  { id: 4, symbol: '🤩', count: 0 },
  { id: 5, symbol: '😍', count: 0 },
]

function App() {
  const [emojis, setEmojis] = useState(EmojisArray)
  const [showResults, setShowResults] = useState(false)

  const handleVote = (id) => {
    setEmojis(emojis.map(emoji => 
      emoji.id === id ? { ...emoji, count: emoji.count + 1 } : emoji
    ))
  }

  const getWinner = () => {
    return emojis.reduce((prev, current) => {
      return (prev.count > current.count) ? prev : current
    })
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Voting for the best emoji</h1>

      <EmojiContainer emojis={emojis} onVote={handleVote} />

      <br />
      <button onClick={() => setShowResults(true)}>
        Show Results
      </button>

      {showResults && <Winner winner={getWinner()} />}
    </div>
  )
}
export default App