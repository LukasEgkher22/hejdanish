import { describe, expect, it } from 'vitest'
import { splitFriends, type Profile } from './friends'

const me: Profile = { userId: '1', username: 'me' }
const anna: Profile = { userId: '2', username: 'anna' }
const bo: Profile = { userId: '3', username: 'bo' }

describe('splitFriends', () => {
  it('makes people friends only when both added each other', () => {
    const rows = [
      { from: me, to: bo },
      { from: bo, to: me },
      { from: anna, to: me },
    ]
    expect(splitFriends(rows, me.userId)).toEqual({ friends: [bo], requests: [anna] })
  })

  it('hides people who have not added me back', () => {
    expect(splitFriends([{ from: me, to: anna }], me.userId)).toEqual({ friends: [], requests: [] })
    expect(splitFriends([{ from: me, to: anna }], anna.userId)).toEqual({ friends: [], requests: [me] })
  })
})
