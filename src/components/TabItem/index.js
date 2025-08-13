// Write your code here
import './index.css'
const TabItem = props => {
  const {eachTabItem, isActive, setActiveTab} = props
  const {tabId, displayText} = eachTabItem
  const selectedTab = isActive ? 'selected-tab' : ''

  return (
    <li className="list-tab-container">
      <button
        className={`text ${selectedTab}`}
        type="button"
        onClick={() => setActiveTab(tabId)}
      >
        {displayText}
      </button>
    </li>
  )
}
export default TabItem
