import './index.css'

const DateItem = props => {
  const {dateDetails, clickDateItem} = props
  const {id, date, emojiUrl} = dateDetails

  const onClickDate = () => {
    clickDateItem(id)
  }

  return (
    <li className="date-item">
      <button type="button" className="date-button" onClick={onClickDate}>
        <p className="date-text">{date}</p>
        {emojiUrl ? (
          <img className="date-emoji" src={emojiUrl} alt={date} />
        ) : (
          ''
        )}
      </button>
    </li>
  )
}

export default DateItem
