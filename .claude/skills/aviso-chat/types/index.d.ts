export type Nivel = number
declare module 'claude-code' {
  interface PluginState {
    'aviso-chat': { percent: number | null; avisado: number }
  }
}
