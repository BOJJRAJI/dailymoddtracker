import {Component} from 'react'
import {Route, Switch} from 'react-router-dom'
import MonthlyEmojis from './components/MonthlyEmojis'
import Charts from './components/Charts'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './components/Login'

import MonthlyEmojisContext, {
  initialMonthsList,
} from './context/MonthlyEmojisContext'

import './App.css'

class App extends Component {
  state = {
    monthsList: initialMonthsList,
  }

  clickDateItem = ({id, emojisList, activeEmojiId, activeMonth}) => {
    const {monthsList} = this.state

    const emojiObject = emojisList.find(
      eachEmojiItem => eachEmojiItem.id === activeEmojiId,
    )

    const datesList = monthsList.find(f => f.month === activeMonth).dates

    const dateObject = datesList.find(eachDateItem => eachDateItem.id === id)

    if (dateObject.emojiUrl === emojiObject.emojiUrl) {
      const newList = monthsList.map(f => {
        const newDates = f.dates.map(e => {
          if (e.id === id) {
            return {...e, emojiUrl: ''}
          }
          return e
        })
        return {
          ...f,
          dates: newDates,
        }
      })

      this.setState({
        monthsList: newList,
      })
    } else {
      const newList = monthsList.map(f => {
        const newDates = f.dates.map(e => {
          if (e.id === id) {
            return {...e, emojiUrl: emojiObject.emojiUrl}
          }
          return e
        })
        return {
          ...f,
          dates: newDates,
        }
      })

      this.setState({
        monthsList: newList,
      })
    }
  }

  render() {
    const {monthsList} = this.state

    return (
      <MonthlyEmojisContext.Provider
        value={{
          monthsList,
          clickDateItem: this.clickDateItem,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={MonthlyEmojis} />
          <ProtectedRoute exact path="/charts" component={Charts} />
        </Switch>
      </MonthlyEmojisContext.Provider>
    )
  }
}

export default App
