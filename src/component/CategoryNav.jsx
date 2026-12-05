import { NavLink } from 'react-router-dom'

export default function CategoryNav({ department }) {
  const links =
    department === 'women'
      ? [
          ['new-in', 'New In'],
          ['clothing', 'Clothing'],
          ['dresses', 'Dresses'],
          ['sale', 'Sale'],
        ]
      : [
          ['new-in', 'New In'],
          ['clothing', 'Clothing'],
          ['girls', 'Girls'],
          ['boys', 'Boys'],
        ]

  return (
    <nav className="flex gap-5 overflow-x-auto border-y border-gray-200 py-4 text-xs uppercase">
      {links.map(([path, label]) => (
        <NavLink
          key={path}
          to={`/${department}/${path}`}
          className={({ isActive }) =>
            isActive
              ? 'border-b-2 border-black pb-2 font-bold'
              : ''
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}