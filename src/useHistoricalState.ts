import {type Dispatch, type SetStateAction, useCallback, useMemo, useState} from "react";

export function useHistoricalState<S = undefined>(): [S | undefined, Dispatch<SetStateAction<S | undefined>>, () => S | undefined, boolean, () => S | undefined, boolean];
export function useHistoricalState<S>(initialState: S | (() => S)): [S, Dispatch<SetStateAction<S>>, () => S, boolean, () => S, boolean];

export function useHistoricalState<S = undefined>(initialState?: S | (() => S)): [S | undefined, Dispatch<SetStateAction<S | undefined>>, () => S | undefined, boolean, () => S | undefined, boolean] {
  const [state, setState] = useState(initialState);

  const [pasts, setPasts] = useState<(S | undefined)[]>([]);
  const [futures, setFutures] = useState<(S| undefined)[]>([]);

  const saveAndSetState: Dispatch<SetStateAction<S | undefined>> = useCallback((newState) => {
    setPasts(prevPasts => [...prevPasts, state]);
    setState(newState);
    setFutures([])
  }, [state]);

  const canUndo = useMemo(() => pasts.length > 0, [pasts]);

  const undo = useCallback(() => {
    if (!canUndo) return;
    setFutures(prevFutures => [...prevFutures, state]);
    const past = pasts[pasts.length - 1];
    setPasts(prevPasts => prevPasts.slice(0, -1));
    setState(past)
    return past
  }, [canUndo, pasts, state])

  const canRedo = useMemo(() => futures.length > 0, [futures]);

  const redo = useCallback(() => {
    if (!canRedo) return;
    setPasts(prevPasts => [...prevPasts, state]);
    const future = futures[futures.length - 1];
    setFutures(prevFutures => prevFutures.slice(0, -1));
    setState(future);
    return future;
  }, [canRedo, futures, state]);

  return [state, saveAndSetState, undo, canUndo, redo, canRedo];
}