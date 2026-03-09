import React from 'react'
import Emoji from './Emoji'

function EmojiContainer({ emojis, onVote }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
      {emojis.map(emoji => (
        <Emoji key={emoji.id} emoji={emoji} onVote={onVote} />
      ))}
    </div>
  )
}
export default EmojiContainer