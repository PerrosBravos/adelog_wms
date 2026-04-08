import { TMenuStructure } from '@/components/layouts/sidebar'
import { MENU_ROUTES } from '@/utils/routes'
import { ICurrentUser } from '../interfaces'

export function buildSidebarMenu (role: ICurrentUser['roleInfo']) {
  const menu: TMenuStructure = []
  MENU_ROUTES.forEach(route => {
    if (route.subRoutes && route.subRoutes.length > 0) {
      const subMenu: TMenuStructure[0]['subMenu'] = []
      route.subRoutes.forEach((subRoute) => {
        if (
          role &&
          subRoute.url &&
          role.pages.findIndex(page => page.url === subRoute.url) !== -1 &&
          subRoute.page &&
          role.pages.findIndex(page => page.page === subRoute.page) !== -1
        ) {
          subMenu.push({
            link: subRoute.url,
            text: subRoute.name,
            icon: subRoute.icon
          })
        }
      })
      if (subMenu.length > 0) {
        menu.push({
          link: route.url!,
          text: route.name,
          icon: route.icon,
          subMenu
        })
      }
    } else {
      // validate if the user has permission to see the route
      if (
        role &&
        route.url &&
        role.pages.findIndex(page => page.url === route.url) !== -1 &&
        route.page &&
        role.pages.findIndex(page => page.page === route.page) !== -1
      ) {
        menu.push({
          link: route.url,
          text: route.name,
          icon: route.icon
        })
      }
    }
  })
  return menu
}
