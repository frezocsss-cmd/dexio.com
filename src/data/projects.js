import ozbecross from '../assets/projects/ozbecross.jpg'
import nexusEducation from '../assets/projects/nexus-education.jpg'
import zunoToyz from '../assets/projects/zuno-toys.jpg'
import laberry from '../assets/projects/laberry.jpg'
import chocoberry from '../assets/projects/chocoberry.jpg'
import fianoFlowers from '../assets/projects/fiano-flowers.jpg'
import londonWear from '../assets/projects/london-wear.jpg'

/**
 * Real, delivered DEXIO projects. Previews are actual homepage screenshots
 * captured from the live sites listed in `url`.
 */
export const PROJECTS = [
  { id: 'ozbecross', image: ozbecross, url: 'https://ozbecross-uz.vercel.app/', filters: ['ecommerce', 'fashion'], size: 'large' },
  { id: 'nexus-education', image: nexusEducation, url: 'https://education-dashboard-nine.vercel.app/', filters: ['education', 'other'], size: 'small' },
  { id: 'zuno-toys', image: zunoToyz, url: 'https://zuno-toysuz.vercel.app/', filters: ['ecommerce', 'other'], size: 'small' },
  { id: 'laberry', image: laberry, url: 'https://www.laberry.uz/', filters: ['ecommerce', 'food'], size: 'large' },
  { id: 'chocoberry', image: chocoberry, url: 'https://www.chocoberry-n1.uz/', filters: ['ecommerce', 'food'], size: 'large' },
  { id: 'fiano-flowers', image: fianoFlowers, url: 'https://sofia-flowers-uz.vercel.app/', filters: ['ecommerce', 'other'], size: 'small' },
  { id: 'london-wear', image: londonWear, url: 'https://london-wear.vercel.app/', filters: ['ecommerce', 'fashion'], size: 'small' },
]

export const FILTERS = ['all', 'ecommerce', 'education', 'fashion', 'food', 'other']
