import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

// Umbrales (porcentaje de la memoria del chat ya usada)
const AVISO = 50 // a partir de aquí: "conviene ir pensando en un chat nuevo"
const URGENTE = 75 // a partir de aquí: "abre un chat nuevo ya"

const percent = atom({ plugin: 'aviso-chat', key: 'percent' } as const, null)
const avisado = atom({ plugin: 'aviso-chat', key: 'avisado' } as const, 0)

export const register: Register = on => {
  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    try {
      const { context } = await $.session.usage()
      const p = context.percent ?? null
      await update($, percent, () => p)
      if (p !== null) {
        const nivel = p >= URGENTE ? 2 : p >= AVISO ? 1 : 0
        const antes = await read($, avisado)
        if (nivel > antes) {
          $.ui.toast(
            nivel === 2
              ? `🔴 Chat al ${p}%: abre un chat nuevo ya`
              : `🟡 Chat al ${p}%: pronto convendrá abrir uno nuevo`,
          )
        }
        await update($, avisado, () => nivel)
      }
    } catch {
      // sin datos de uso: no se muestra nada
    }
    return result
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const p = await read($, percent)
    if (e.props.hasSurvey) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    if (p === null || p < AVISO) {
      return (
        <Box>
          <Text dimColor>
            {p === null ? '🟢 Chat: midiendo…' : `🟢 Chat al ${p}%: todo bien`}
          </Text>
        </Box>
      )
    }
    const urgente = p >= URGENTE
    return (
      <Box>
        <Text color={urgente ? 'red' : 'yellow'}>
          {urgente
            ? `🔴 Chat lleno al ${p}%. Abre un chat nuevo (escribe: «Lee CLAUDE.md y docs/PENDIENTE.md y sigue»).`
            : `🟡 Chat al ${p}%. Cuando acabes lo que estás haciendo, conviene abrir uno nuevo.`}
        </Text>
      </Box>
    )
  })
}
