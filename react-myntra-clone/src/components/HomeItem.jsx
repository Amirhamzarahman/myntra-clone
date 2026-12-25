import { useDispatch, useSelector } from 'react-redux'
import { bagActions } from '../store/bagSlice'


const HomeItem = ({item}) => {
  const dispatch = useDispatch()
 const inBag = useSelector(store => store.bag).includes(item.id)
  return (
    <div>
        <div className="item-container">
      <img className="item-image" src={item.image} alt="item image"/>
      <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
      <button className="btn-add-bag"
  onClick={() => dispatch(inBag ? bagActions.removeFromBag(item.id) : bagActions.addToBag(item.id))}>
  {inBag ? 'Remove' : 'Add to Bag'}
</button>
    </div>
    </div>
  )
}

export default HomeItem