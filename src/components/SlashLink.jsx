import { forwardRef } from 'react'
import { Link as RouterLink, NavLink as RouterNavLink } from 'react-router-dom'

/**
 * Internal links point at the address the site actually serves, with the
 * trailing slash (/about/ rather than /about). GitHub Pages redirects the
 * slash-less address, so every click and every crawl used to cost an extra
 * hop. Query strings and #anchors are kept as written; "/" is unchanged.
 */
export function withSlash(to) {
  if (typeof to !== 'string' || !to.startsWith('/')) return to
  const m = /^([^?#]*)(.*)$/.exec(to)
  const path = m[1]
  if (path === '' || path.endsWith('/')) return to
  return `${path}/${m[2]}`
}

export const Link = forwardRef(function Link({ to, ...rest }, ref) {
  return <RouterLink ref={ref} to={withSlash(to)} {...rest} />
})

export const NavLink = forwardRef(function NavLink({ to, ...rest }, ref) {
  return <RouterNavLink ref={ref} to={withSlash(to)} {...rest} />
})
