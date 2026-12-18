export const gifts = [
  ['amazon', 'Amazon Gift Card', 'Gift cards', 'voucher', 0],
  ['headphones', 'Headphones', 'Audio', 'appliances', 1],
  ['watch', 'Smartwatch', 'Wearables', 'electronics', 0],
  ['speaker', 'Bluetooth Speaker', 'Audio', 'electronics', 2],
  ['geyser', 'Water Geyser', 'Home appliances', 'appliances', 2],
  ['earbuds', 'Wireless Earbuds', 'Audio', 'electronics', 1],
  ['iron', 'Steam Iron', 'Home appliances', 'appliances', 3],
  ['air-fryer', 'Air Fryer', 'Home appliances', 'electronics', 3],
].map(([id, name, category, sheet, index]) => ({
  id, name, category, sheet, position: (index % 2 * 100) + '% ' + Math.floor(index / 2) * 100 + '%'
}))
