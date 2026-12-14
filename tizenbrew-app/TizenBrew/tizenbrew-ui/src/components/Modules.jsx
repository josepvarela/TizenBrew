import { useFocusable } from '@noriginmedia/norigin-spatial-navigation';
import { useEffect, useContext } from 'react';
import { GlobalStateContext } from './ClientContext.jsx';
import { Events } from './WebSocketClient.js';

function ModuleTile({ module, id, state }) {
  const { ref, focused } = useFocusable();

  useEffect(() => {
    if (focused && ref.current) {
      ref.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest',
      });
    }
  }, [focused, ref]);

  function handleOnClick() {
    for (const key of (module.keys || [])) {
      tizen.tvinputdevice.registerKey(key);
    }

    state.client.send({
      type: Events.LaunchModule,
      payload: module
    });

    if (!module.evaluateScriptOnDocumentStart) {
      location.href = module.appPath;
    }
  }

  const name = module.appName || module.name || 'Unknown Module';
  const initials = name.trim().slice(0, 2).toUpperCase();

  return (
    <button
      key={module.fullName || id}
      ref={ref}
      type="button"
      onClick={handleOnClick}
      aria-label={name}
      className={`group flex flex-col items-center justify-start gap-3 rounded-2xl bg-slate-900/90 p-4 text-center shadow-xl ring-1 ring-white/10 transition-transform ${focused ? 'focus scale-105' : 'hover:bg-slate-800'}`}
      style={{ minHeight: '25vh', width: '100%' }}
    >
      <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-700 to-slate-950 shadow-lg ring-1 ring-white/10"
        style={{ width: 'min(13vh, 13vw)', height: 'min(13vh, 13vw)' }}>
        <span className="absolute text-4xl font-bold text-slate-300">{initials}</span>
        {module.icon && (
          <img
            src={module.icon}
            alt=""
            className="relative z-10 h-full w-full object-contain"
            onError={(event) => { event.currentTarget.style.display = 'none'; }}
          />
        )}
      </div>
      <span className="line-clamp-2 max-w-full text-lg font-semibold text-white">
        {name}
      </span>
    </button>
  );
}

export default function Modules() {
  const { state } = useContext(GlobalStateContext);
  const modules = state?.sharedData?.modules || [];

  return (
    <main className="relative h-full overflow-y-auto px-8 py-6">
      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-3 gap-5 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {modules.map((module, moduleIdx) => (
          <ModuleTile
            module={module}
            id={moduleIdx}
            state={state}
          />
        ))}
      </div>
      {modules.length === 0 && (
        <div className="flex h-full items-center justify-center text-xl text-slate-300">
          No hay módulos instalados
        </div>
      )}
    </main>
  );
}