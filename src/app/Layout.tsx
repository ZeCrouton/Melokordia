import { NavLink, Outlet } from 'react-router-dom'
import { ChartIcon, GearIcon, HomeIcon, Logo, NeckIcon, PathIcon, TargetIcon } from '../components/icons'
import { useAppState } from '../state/AppState'

const NAV = [
  { to: '/', end: true, icon: <HomeIcon />, long: 'Accueil', short: 'Accueil' },
  { to: '/parcours', icon: <PathIcon />, long: 'Mon parcours', short: 'Parcours' },
  { to: '/exercices', icon: <TargetIcon />, long: 'Exercices', short: 'Exercices' },
  { to: '/progres', icon: <ChartIcon />, long: 'Mes progrès', short: 'Progrès' },
  { to: '/reglages', icon: <GearIcon />, long: 'Réglages', short: 'Réglages' },
]

/** En mode Libre, il n'y a pas de parcours : l'exploration du manche prend sa place. */
const NAV_LIBRE = NAV.map((n) => (n.to === '/parcours' ? { to: '/explorer', icon: <NeckIcon />, long: 'Explorer le manche', short: 'Explorer' } : n))

function Brand() {
  return (
    <div className="flex items-center gap-2">
      <Logo />
      <span className="font-display text-3xl font-bold">Melokordia</span>
    </div>
  )
}

export function Layout() {
  const { status, data } = useAppState()
  const nav = data.settings.mode === 'libre' ? NAV_LIBRE : NAV
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[17rem_1fr]">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-sun focus:px-4 focus:py-2 focus:font-bold"
      >
        Aller au contenu
      </a>

      {/* Barre latérale (ordinateur et tablette) */}
      <aside className="hidden p-4 md:block">
        <div className="sticker sticky top-4 p-4">
          <div className="mb-6 px-1">
            <Brand />
          </div>
          <nav aria-label="Navigation principale">
            <ul className="flex flex-col gap-2">
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.end}
                    className={({ isActive }) =>
                      `flex min-h-13 items-center gap-3 rounded-2xl border-[3px] px-3 font-display text-lg font-semibold ${
                        isActive
                          ? 'border-ink bg-sun shadow-[0_4px_0_var(--color-ink)]'
                          : 'border-transparent hover:bg-lilac-2'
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

      <div className="flex min-w-0 flex-col pb-32 md:pb-0">
        <header className="px-5 pt-5 md:hidden">
          <Brand />
        </header>
        {status === 'unsaved' && (
          <div role="alert" className="sticker mx-5 mt-4 bg-danger px-4 py-3 font-semibold">
            Impossible d’enregistrer sur cet appareil : ta progression ne sera pas conservée. Dans
            Réglages, exporte ta sauvegarde pour ne rien perdre.
          </div>
        )}
        <main id="contenu" className="mx-auto w-full max-w-3xl px-5 py-6 md:px-8 md:py-10">
          <Outlet />
        </main>
      </div>

      {/* Barre d'onglets flottante (smartphone) */}
      <nav
        aria-label="Navigation principale"
        className="sticker fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 p-1.5 md:hidden"
      >
        <ul className="grid grid-cols-5 gap-1">
          {nav.map((n) => (
            <li key={n.to}>
              <NavLink
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `flex min-h-16 flex-col items-center justify-center gap-0.5 rounded-2xl border-[3px] text-[13px] font-bold ${
                    isActive ? 'border-ink bg-sun' : 'border-transparent'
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
