import {Component} from 'react'
import {GrFormPrevious, GrFormNext} from 'react-icons/gr'

import EmojiItem from '../EmojiItem'
import DayItem from '../DayItem'
import DateItem from '../DateItem'
import Header from '../Header'

import './index.css'
import Context, {
  emojisList,
  initialMonthsList,
} from '../../context/MonthlyEmojisContext'

const daysList = [
  {
    id: '3639dd44-a5d5-11ec-b909-0242ac120002',
    day: 'Sun',
    dayNumber: 1,
  },
  {
    id: '3639e17c-a5d5-11ec-b909-0242ac120002',
    day: 'Mon',
    dayNumber: 2,
  },
  {
    id: '3639e37a-a5d5-11ec-b909-0242ac120002',
    day: 'Tue',
    dayNumber: 3,
  },
  {
    id: '3639e532-a5d5-11ec-b909-0242ac120002',
    day: 'Wed',
    dayNumber: 4,
  },
  {
    id: '3639e8c0-a5d5-11ec-b909-0242ac120002',
    day: 'Thu',
    dayNumber: 5,
  },
  {
    id: '3639ea32-a5d5-11ec-b909-0242ac120002',
    day: 'Fri',
    dayNumber: 6,
  },
  {
    id: '3639eb90-a5d5-11ec-b909-0242ac120002',
    day: 'Sat',
    dayNumber: 0,
  },
]

class MonthlyEmojis extends Component {
  state = {
    activeMonth: initialMonthsList[0].month,
    activeEmojiId: emojisList[0].id,
    selectedEmoji: emojisList[0].emojiUrl,
    selectedDay: daysList[0].dayNumber.toString(),
  }

  onChangeEmojiOptionID = event => {
    this.setState({selectedEmoji: event.target.value})
  }

  onChangeWeekOptionID = event => {
    this.setState({selectedDay: event.target.value})
  }

  getFilterCount = () => {
    const {selectedEmoji, selectedDay, activeMonth} = this.state
    const {monthsList} = this.context

    let count = 0

    monthsList.forEach(actualMonth => {
      actualMonth.dates.forEach(d => {
        const dayOfWeek = d.date % 7
        if (
          d.emojiUrl === selectedEmoji &&
          Number(selectedDay) === dayOfWeek &&
          actualMonth.month === activeMonth
        ) {
          count += 1
        }
      })
    })

    return count
  }

  renderMonthFilters = () => {
    const {selectedEmoji, selectedDay} = this.state
    const filterCount = this.getFilterCount()

    return (
      <div className="filters-list">
        <div className="select-fields-container">
          <select
            id="select"
            className="input"
            value={selectedEmoji}
            onChange={this.onChangeEmojiOptionID}
          >
            {emojisList.map(eachOption => (
              <option key={eachOption.id} value={eachOption.emojiUrl}>
                {eachOption.emojiName}
              </option>
            ))}
          </select>
          <select
            id="select"
            className="input"
            value={selectedDay}
            onChange={this.onChangeWeekOptionID}
          >
            {daysList.map(eachOption => (
              <option
                key={eachOption.id}
                value={eachOption.dayNumber.toString()}
              >
                {eachOption.day}
              </option>
            ))}
          </select>
        </div>
        <h1 className="filter-count-text">{filterCount}</h1>
      </div>
    )
  }

  clickEmojiItem = id => {
    this.setState({
      activeEmojiId: id,
    })
  }

  renderEmojisList = () => {
    const {activeEmojiId} = this.state

    return (
      <ul className="emojis-list">
        {emojisList.map(eachEmojiItem => (
          <EmojiItem
            key={eachEmojiItem.id}
            isActive={activeEmojiId === eachEmojiItem.id}
            emojiDetails={eachEmojiItem}
            clickEmojiItem={this.clickEmojiItem}
          />
        ))}
      </ul>
    )
  }

  renderMonthList = () => {
    const {activeMonth, activeEmojiId} = this.state
    const {monthsList, clickDateItem} = this.context
    const activeMonthObj = monthsList.find(f => f.month === activeMonth)

    return (
      <div className="month-container">
        <div className="buttons-container">
          <button
            className="button"
            data-testid="previous-button"
            aria-label="previousButton"
            disabled={activeMonth === 1}
            type="button"
            onClick={() => {
              this.setState({
                activeMonth: activeMonth - 1,
              })
            }}
          >
            <GrFormPrevious
              color={activeMonth === 1 ? 'grey' : 'white'}
              fontSize="24px"
            />
          </button>
          <h1 className="month-header-text">{activeMonthObj.monthName}</h1>
          <button
            className="button"
            data-testid="next-button"
            aria-label="nextButton"
            disabled={activeMonth === 12}
            type="button"
            onClick={() => {
              this.setState({
                activeMonth: activeMonth + 1,
              })
            }}
          >
            <GrFormNext
              color={activeMonth === 12 ? 'grey' : 'white'}
              fontSize="24px"
            />
          </button>
        </div>
        <ul className="days-list">
          {daysList.map(eachDay => (
            <DayItem key={eachDay.id} dayDetails={eachDay} />
          ))}
        </ul>
        <ul className="date-list">
          {activeMonthObj.dates.map(eachDate => (
            <DateItem
              key={eachDate.id}
              dateDetails={eachDate}
              clickDateItem={() => {
                clickDateItem({
                  id: eachDate.id,
                  emojisList,
                  activeEmojiId,
                  activeMonth,
                })
              }}
            />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    return (
      <>
        <Header />
        <div className="app-container">
          <div className="month-list-filter-container">
            {this.renderMonthList()}
            <div className="filters-container">
              {this.renderEmojisList()}
              {this.renderMonthFilters()}
            </div>
          </div>
        </div>
      </>
    )
  }
}

MonthlyEmojis.contextType = Context

export default MonthlyEmojis
