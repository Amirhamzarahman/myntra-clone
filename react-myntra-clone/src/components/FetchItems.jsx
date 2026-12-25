import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { itemsActions } from '../store/itemsSlice'
import { fetchActions } from '../store/FetchStatusSlice'

const FetchItems = () => {
  const fetchStatus = useSelector(store => store.fetchStatus)
  const dispatch = useDispatch()

  useEffect(() => {
    const controller = new AbortController()
    dispatch(fetchActions.markFetchingStarted())
    fetch('http://localhost:8080/items', { signal: controller.signal })
      .then(res => res.json())
      .then(({ items }) => {
        dispatch(itemsActions.addInitialItems(items[0]))
        dispatch(fetchActions.markFetchDone())
        dispatch(fetchActions.markFetchingFinished())
      })
      .catch(err => {
        if (err.name !== 'AbortError') console.error(err)
      })
    return () => controller.abort()
  }, [dispatch])

  return (
    <div>
      Fetch Done: {String(fetchStatus.fetchDone)} | Currently Fetching: {String(fetchStatus.currentlyFetching)}
    </div>
  )
}
export default FetchItems