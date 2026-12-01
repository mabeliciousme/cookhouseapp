export const camps = ['Bedok Camp', 'Kranji Camp', 'Pasir Ris Camp']

export const meals = {
  Breakfast: { time: '06:00–08:30', dishes: ['nasi', 'toast', 'siam'] },
  Lunch: { time: '11:30–13:30', dishes: ['chicken', 'noodles'] },
  Dinner: { time: '17:30–19:30', dishes: ['rendang', 'chicken'] },
}

export const dishes = {
  nasi: { name: 'Nasi Lemak', description: 'Fragrant coconut rice with crispy chicken, sambal, anchovies and egg.', nutrition: [620, 24, 68], votes: 42, tag: 'Cookhouse favourite' },
  toast: { name: 'Kaya Toast Set', description: 'Golden kaya toast with soft-boiled eggs, served Singapore-style.', nutrition: [390, 14, 46], votes: 28 },
  siam: { name: 'Mee Siam', description: 'Rice vermicelli in a tangy gravy with egg, tofu and fresh lime.', nutrition: [460, 16, 62], votes: 19 },
  chicken: { name: 'Hainanese Chicken Rice', description: 'Tender poached chicken with fragrant rice, cucumber and chilli.', nutrition: [570, 31, 63], votes: 36 },
  noodles: { name: 'Fishball Noodle Soup', description: 'Springy fishballs, noodles and leafy greens in a light broth.', nutrition: [430, 23, 56], votes: 24 },
  rendang: { name: 'Beef Rendang', description: 'Slow-cooked beef in a spiced coconut sauce with rice and greens.', nutrition: [670, 34, 62], votes: 35 },
}

export const demoFeedback = [
  { meal: 'Breakfast', rating: 5, comment: 'The nasi lemak sambal was just right.', daysAgo: 0 },
  { meal: 'Lunch', rating: 4, comment: 'Good portion of chicken rice.', daysAgo: 1 },
  { meal: 'Dinner', rating: 4, comment: 'Would love a little more greens.', daysAgo: 2 },
  { meal: 'Breakfast', rating: 3, comment: '', daysAgo: 3 },
  { meal: 'Lunch', rating: 5, comment: '', daysAgo: 4 },
  { meal: 'Dinner', rating: 4, comment: '', daysAgo: 5 },
  { meal: 'Breakfast', rating: 4, comment: '', daysAgo: 6 },
]

export function singaporeDate(date = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Singapore' }).format(date)
}
