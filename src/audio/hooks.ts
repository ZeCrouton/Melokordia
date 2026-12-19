import { useEffect, useRef, useSyncExternalStore } from 'react'
import { useAppState } from '../state/AppState'
import { BPM_MAX, BPM_MIN } from '../storage/schema'
import { audio } from './engine'
import { transport } from './transport'

/** L'état du lecteur : `playing` vaut l'identifiant de ce qui joue, ou null. */
export const useTransport = () => useSyncExternalStore(transport.subscribe, transport.getState)

/** Applique les réglages de volume, de son coupé et de type de cordes au moteur audio. À poser une fois, à la racine. */
export function useAudioSettings(): void {
  const { settings } = useAppState().data
  useEffect(() => {
    audio.setVolume(settings.soundVolume)
    audio.setMuted(settings.soundMuted)
  }, [settings.soundVolume, settings.soundMuted])
  useEffect(() => void audio.setStrings(settings.cordes), [settings.cordes])
}

/** Le tempo réglé par l'utilisateur, et de quoi le lire à tout moment depuis l'ordonnanceur (même pendant la lecture). */
export function useBpm() {
  const { data, update } = useAppState()
  const bpm = data.settings.bpm
  const ref = useRef(bpm)
  useEffect(() => {
    ref.current = bpm
  }, [bpm])
  const setBpm = (v: number) => update((d) => ({ ...d, settings: { ...d.settings, bpm: Math.min(BPM_MAX, Math.max(BPM_MIN, Math.round(v))) } }))
  return { bpm, setBpm, getBpm: () => ref.current }
}

/** Son coupé ou non, et de quoi le basculer. */
export function useMute() {
  const { data, update } = useAppState()
  const muted = data.settings.soundMuted
  const setMuted = (v: boolean) => update((d) => ({ ...d, settings: { ...d.settings, soundMuted: v } }))
  return { muted, setMuted }
}
