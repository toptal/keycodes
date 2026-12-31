import { getKeyCodeEvent } from './get-key-code-event'

describe('getKeyCodeEvent', () => {
  const letter = { key: 'A', code: 'KeyA', keyCode: 65, which: 65 }

  it.each([true, false])('describes uppercase A with shiftKey=%s', shiftKey => {
    expect(getKeyCodeEvent({ ...letter, shiftKey })?.description).toBe('A')
  })

  it('keeps the lowercase description after an uppercase lookup', () => {
    getKeyCodeEvent(letter)
    expect(getKeyCodeEvent({ ...letter, key: 'a' })?.description).toBe('a')
  })

  it('does not match an unrelated physical key', () => {
    expect(getKeyCodeEvent({ ...letter, code: 'KeyB' })).toBeUndefined()
  })

  it('keeps the exact match for a shifted symbol', () => {
    const symbol = { key: '!', code: 'Digit1', keyCode: 49, which: 49 }

    expect(getKeyCodeEvent(symbol)?.key).toBe('!')
  })
})
