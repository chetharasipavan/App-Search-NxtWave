import './index.css'

const AppItem = props => {
  const {eachAppItem} = props
  const {appName, imageUrl} = eachAppItem

  return (
    <li className="app-item">
      <img src={imageUrl} className="app-img" alt={appName} />
      <p className="name">{appName}</p>
    </li>
  )
}

export default AppItem
