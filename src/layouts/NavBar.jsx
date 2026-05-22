import { NavLink, Outlet, useLoaderData } from "react-router-dom"

export default function NavBar() {
  const pages = useLoaderData()

  return (
    <div className="navbar">
      <header>
        <nav>
          <NavLink to="/">Home</NavLink>

          {pages.map((page) => (
            <NavLink to={`/cosmos/${page.id}`} key={page.id}>
              {page.name}
            </NavLink>
          ))}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

export const pageLoader = async () => {
  const res = await fetch('http://localhost:4003/cosmos')

  if (!res.ok) {
    throw Error('Could not find the page')
  }

  return res.json()
}