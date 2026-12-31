import { keyCodeEventValues } from '../keycodes'
import { KeyCodeEvent } from '../types/key-code-events'

export const getKeyCodeEvent = (
  keyCode: KeyCodeEvent
): KeyCodeEvent | undefined => {
  const match = keyCodeEventValues.find(
    keyCodeEvent =>
      keyCodeEvent.code === keyCode.code && keyCodeEvent.key === keyCode.key
  )

  if (
    !match &&
    /^[A-Z]$/.test(keyCode.key) &&
    keyCode.code === `Key${keyCode.key}`
  ) {
    return { ...keyCode, description: keyCode.key }
  }

  return match
}
