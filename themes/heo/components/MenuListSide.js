import { earthranMenu } from '../earthran-menu'
import { MenuItemCollapse } from './MenuItemCollapse'

export const MenuListSide = props => {
  const links = earthranMenu

  if (!links || links.length === 0) {
    return null
  }

  return (
    <nav className='flex-col space-y-1'>
      {links?.map((link, index) => (
        <MenuItemCollapse key={index} link={link} />
      ))}
    </nav>
  )
}
