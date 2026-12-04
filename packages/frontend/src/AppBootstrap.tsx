import { useCallback, useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { LandingShell } from './components/LandingShell';

interface AppRuntimeProps {
  openWalletOnReady?: boolean;
}

type AppRuntimeComponent = ComponentType<AppRuntimeProps>;

const shouldLoadRuntimeImmediately = () => {
  if (typeof window === 'undefined') return false;
  const searchParams = new URLSearchParams(window.location.search);

  return searchParams.has('code') || searchParams.has('error');
};

export const AppBootstrap = () => {
  const [Runtime, setRuntime] = useState<AppRuntimeComponent | null>(null);
  const [isRuntimeLoading, setIsRuntimeLoading] = useState(shouldLoadRuntimeImmediately);
  const [openWalletOnReady, setOpenWalletOnReady] = useState(false);
  const runtimePromiseRef = useRef<Promise<{ AppRuntime: AppRuntimeComponent }> | null>(null);

  const loadRuntime = useCallback(
    async ({ openWallet = false }: { openWallet?: boolean } = {}) => {
      if (openWallet) {
        setOpenWalletOnReady(true);
      }

      if (Runtime || runtimePromiseRef.current) {
        return;
      }

      setIsRuntimeLoading(true);
      const runtimePromise = import('./AppRuntime');
      runtimePromiseRef.current = runtimePromise;
      const runtime = await runtimePromise;
      setRuntime(() => runtime.AppRuntime);
      setIsRuntimeLoading(false);
    },
    [Runtime],
  );

  useEffect(() => {
    if (!isRuntimeLoading || Runtime || runtimePromiseRef.current) {
      return;
    }

    const runtimePromise = import('./AppRuntime');
    runtimePromiseRef.current = runtimePromise;

    void runtimePromise.then((runtime) => {
      setRuntime(() => runtime.AppRuntime);
      setIsRuntimeLoading(false);
    });
  }, [Runtime, isRuntimeLoading]);

  if (Runtime) {
    return <Runtime openWalletOnReady={openWalletOnReady} />;
  }

  return (
    <LandingShell
      isRuntimeLoading={isRuntimeLoading}
      onConnectWallet={() => void loadRuntime({ openWallet: true })}
    />
  );
};
