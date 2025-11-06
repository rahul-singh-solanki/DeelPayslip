
const monthNames = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
]

type formatDateRange = (fromDate: string | Date, toDate: string | Date) => string
export const formatDateRange: formatDateRange = (fromDate, toDate)  => {
  const from = new Date(fromDate)
  const to = new Date(toDate)
  
  const fromDay = from.getDate().toString()
  const toDay = to.getDate().toString()
  
  const fromMonth = monthNames[to.getMonth()]
  const toMonth = monthNames[to.getMonth()]
  
  const fromYear = from.getFullYear().toString().slice(-2)
  const toYear = to.getFullYear().toString().slice(-2)

  if (fromYear !== toYear) {
    return `${fromDay} ${fromMonth} '${fromYear} to ${toDay} ${toMonth} '${toYear}`
  } else if (fromMonth !== toMonth) {
    return `${fromDay} ${fromMonth} to ${toDay} ${toMonth} '${toYear}`
  } else {
    return `${fromDay} to ${toDay} ${toMonth} '${toYear}`
  }
}

type FormatDate = (date: string | Date) => string
export const formatDate: FormatDate = (date) => {
  const d = new Date(date)
  const day = d.getDate().toString()
  const month = monthNames[d.getMonth()]
  const year = d.getFullYear().toString().slice(-2)
  return `${day} ${month} '${year}`
}
