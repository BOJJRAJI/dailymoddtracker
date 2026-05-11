import './index.css'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

import {Component} from 'react'
import MonthlyEmojisContext, {
  emojisList,
} from '../../context/MonthlyEmojisContext'
import Header from '../Header'

class Charts extends Component {
  constructor(props) {
    super(props)
    this.state = {
      activeMonth: 1,
    }
  }

  handleMonthChange = newMonth => {
    this.setState({activeMonth: newMonth})
  }

  render() {
    const {monthsList} = this.context
    const {activeMonth} = this.state

    const newData = []

    // eslint-disable-next-line no-plusplus
    for (let index = 0; index < emojisList.length; index++) {
      const d = emojisList[index]

      let count = 0

      monthsList.map(i =>
        // eslint-disable-next-line array-callback-return
        i.dates.map(f => {
          if (f.emojiUrl === d.emojiUrl) {
            // eslint-disable-next-line no-plusplus
            count++
          }
        }),
      )

      newData.push({
        name: d.emojiName,
        'Used Count': count,
        amt: count,
        url: d.emojiUrl,
      })
    }

    const monthlyData = []

    // Iterate through each month
    monthsList.forEach(month => {
      const monthData = []

      // Iterate through emojisList for each month
      emojisList.forEach(emoji => {
        let count = 0

        // Count emoji usage for the current month
        month.dates.forEach(date => {
          if (date.emojiUrl === emoji.emojiUrl) {
            // eslint-disable-next-line no-plusplus
            count++
          }
        })

        monthData.push({
          name: emoji.emojiName,
          'Used Count': count,
          amt: count,
          url: emoji.emojiUrl,
        })
      })

      monthlyData.push({
        month: month.month,
        monthName: month.monthName,
        data: monthData,
      })
    })

    const activeMonthData =
      monthlyData.find(month => month.month.toString() === activeMonth)?.data ||
      []

    return (
      <div className="charts-app-container">
        <Header />
        <div>
          <div>
            <h1 className="heading-text-charts">Overall Emojis Reports</h1>
            <div className="emoji-count-cards">
              {newData.map(f => (
                <div key={f.name} className="emoji-count-card">
                  <img src={f.url} alt={f.name} />
                  <span>{f['Used Count']}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h1 className="heading-text-charts">Monthly Chart</h1>
            <select
              onChange={e => this.handleMonthChange(e.target.value)}
              style={{marginBottom: '10px'}}
            >
              {monthlyData.map(month => (
                <option key={month.month} value={month.month}>
                  {month.monthName}
                </option>
              ))}
            </select>
            <BarChart width={600} height={400} data={activeMonthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Used Count" fill="#8884d8" />
            </BarChart>
          </div>
        </div>
      </div>
    )
  }
}

Charts.contextType = MonthlyEmojisContext

export default Charts
