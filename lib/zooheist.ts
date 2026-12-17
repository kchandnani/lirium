// Zoo Heist drop table, mirrored from GameConfig.json in the game repo.
// Cut values are cumulative percentages.

export const RARITIES = [
  { key: 'common', label: 'Common', odds: '70%', cut: 70, color: '#B4B0A5' },
  { key: 'uncommon', label: 'Uncommon', odds: '22%', cut: 92, color: '#5FB394' },
  { key: 'rare', label: 'Rare', odds: '7%', cut: 99, color: '#7B98FF' },
  { key: 'epic', label: 'Epic', odds: '0.98%', cut: 99.98, color: '#C08AEB' },
  { key: 'legendary', label: 'Legendary', odds: '0.02%', cut: 100, color: '#F2AA34' },
] as const

export const ITEMS = [
  'Beanie',
  'Flat cap',
  'Miner’s helmet',
  'Night goggles',
  'Crowbar',
  'Cordless drill',
  'Flashlight',
  'Bolt cutters',
  'Duffel bag',
  'Grappling rope',
  'Backpack',
  'Loot sack',
]
