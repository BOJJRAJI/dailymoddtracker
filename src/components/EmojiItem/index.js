import './index.css'

const EmojiItem = props => {
  const {emojiDetails, isActive, clickEmojiItem} = props
  const {id, emojiName, emojiUrl} = emojiDetails

  const activeClassName = isActive ? 'highlight-image' : ''

  const onClickEmoji = () => {
    clickEmojiItem(id)
  }

  return (
    <li className="emoji-item">
      <button type="button" className="emoji-button" onClick={onClickEmoji}>
        <p className="emoji-name">{emojiName}</p>
        <div className="emoji-container">
          <img
            className={`emoji-image ${activeClassName}`}
            src={emojiUrl}
            alt={emojiName}
          />
        </div>
      </button>
    </li>
  )
}

export default EmojiItem
