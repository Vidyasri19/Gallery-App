// Write your code here.

import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, isActive, setActiveThumbnailId} = props
  const {thumbnailUrl, thumbnailAltText, id} = imageDetails

  const onClickThumbnail = () => {
    setActiveThumbnailId(id)
  }

  const activeClassName = isActive ? 'active-thumbnail' : ''

  return (
    <li className="thumbnail-item">
      <button
        type="button"
        className="thumbnail-button"
        onClick={onClickThumbnail}
      >
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={`thumbnail-image ${activeClassName}`}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
