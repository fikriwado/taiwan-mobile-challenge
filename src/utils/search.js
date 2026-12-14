export const filterByKeyword = (list, keyword, key = 'name') => {
  const k = keyword.trim().toLowerCase()
  return list.filter((entry) => entry[key].toLowerCase().includes(k))
}
