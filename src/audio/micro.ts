import { useCallback, useEffect, useRef, useState } from 'react'
import { detectFreq, windowFor } from './accordeur'
import { audio } from './engine'

export type MicState = 'arret' | 'demande' | 'ecoute' | 'refuse' | 'panne'

export const micAvailable = () => typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

/** Écoute le micro et donne la fréquence jouée toutes les 60 ms, ou null. Le son est analysé sur place : il n'est ni gardé, ni envoyé, ni rejoué. */
export function useMic(onFreq: (freq: number | null) => void) {
  const [state, setState] = useState<MicState>('arret')
  const listener = useRef(onFreq)
  useEffect(() => {
    listener.current = onFreq
  })
  const release = useRef<() => void>(() => {})
  /** Change à chaque arrêt : une autorisation accordée trop tard ne rallume pas le micro. */
  const turn = useRef(0)

  const stop = useCallback(() => {
    turn.current++
    release.current()
    release.current = () => {}
    setState((s) => (s === 'ecoute' || s === 'demande' ? 'arret' : s))
  }, [])

  const start = async () => {
    stop()
    const mine = turn.current
    const ctx = audio.ensure()
    if (!ctx || !micAvailable()) return setState('panne')
    setState('demande')
    let stream: MediaStream | undefined
    try {
      // Les corrections prévues pour la voix abîment les notes tenues.
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
      const tracks = stream.getTracks()
      const cut = () => tracks.forEach((t) => t.stop())
      if (mine !== turn.current) return cut()
      release.current = cut
      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = windowFor(ctx.sampleRate)
      source.connect(analyser)
      const buf = new Float32Array(analyser.fftSize)
      const timer = window.setInterval(() => {
        analyser.getFloatTimeDomainData(buf)
        listener.current(detectFreq(buf, ctx.sampleRate))
      }, 60)
      release.current = () => {
        window.clearInterval(timer)
        source.disconnect()
        cut()
      }
      tracks[0]?.addEventListener('ended', stop)
      setState('ecoute')
    } catch (e) {
      stream?.getTracks().forEach((t) => t.stop())
      if (mine === turn.current) setState((e as DOMException).name === 'NotAllowedError' ? 'refuse' : 'panne')
    }
  }

  // Le micro ne reste jamais ouvert derrière un autre écran ou une autre application.
  useEffect(() => {
    const hide = () => document.hidden && stop()
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      stop()
    }
  }, [stop])

  return { state, start, stop }
}
