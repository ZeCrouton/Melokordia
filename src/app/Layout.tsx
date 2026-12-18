import { NavLink, Outlet } from 'react-router-dom'
import { ChartIcon, GearIcon, HomeIcon, Logo, PathIcon, TargetIcon } from '../components/icons'
import { useAppState } from '../state/AppState'

const NAV = [
  { to: '/', end: true, icon: <HomeIcon />, long: 'Accueil', short: 'Accueil' },
  { to: '/parcours', icon: <PathIcon />, long: 'Mon parcours', short: 'Parcours' },
  { to: '/exercices', icon: <TargetIcon />, long: 'Exercices', short: 'Exercices' },
  { to: '/progres', icon: <ChartIcon />, long: 'Mes progrès', short: 'Progrès' },
  { to: '/reglages', icon: <GearIcon />, long: 'Réglages', short: 'Réglages' },
]

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <Logo />
      <span className="font-display text-2xl font-bold tracking-tight">Melokordia</span>
    </div>
  )
}

export function Layout() {
  const { status } = useAppState()
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_1fr]">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-night"
      >
        Aller au contenu
      </a>

      {/* Barre latérale (ordinateur et tablette) */}
      <aside className="hidden border-r border-line bg-deep px-4 py-6 md:block">
        <div className="sticky top-6">
          <div className="mb-8 px-2">
            <Brand />
          </div>
          <nav aria-label="Navigation principale">
            <ul className="flex flex-col gap-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.end}
                    className={({ isActive }) =>
                      `flex min-h-12 items-center gap-3 rounded-xl px-3 font-medium transition-colors ${
                        isActive ? 'bg-slate text-ink' : 'text-mute hover:bg-slate/60 hover:text-ink'
                      }`
                    }
                  >
                    {n.icon}
                    {n.long}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col pb-24 md:pb-0">
        <header className="border-b border-line px-5 py-4 md:hidden">
          <Brand />
        </header>
        {status === 'unsaved' && (
          <div role="alert" className="bg-danger px-5 py-3 text-night">
            Impossible d’enregistrer sur cet appareil : ta progression ne sera pas conservée. Dans
            Réglages, exporte ta sauvegarde pour ne rien perdre.
          </div>
        )}
        <main id="contenu" className="mx-auto w-full max-w-3xl px-5 py-8 md:px-10 md:py-12">
          <Outlet />
        </main>
      </div>

      {/* Barre d'onglets (smartphone) */}
      <nav
        aria-label="Navigation principale"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-deep pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="grid grid-cols-5">
          {NAV.map((n) => (
            <li key={n.to}>
              <NavLink
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13px] font-medium ${
                    isActive ? 'text-brass' : 'text-mute'
                  }`
                }
              >
                {n.icon}
                {n.short}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
