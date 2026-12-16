// Who is a friend and who only asked. The database has one row per "user_id added friend_id":
// two people are friends when both rows exist, and a row in one direction only is a request.

export interface Profile {
  userId: string
  username: string
}

export interface FriendRow {
  from: Profile
  to: Profile
}

export interface FriendLists {
  /** People who added me and whom I added. */
  friends: Profile[]
  /** People who added me, but whom I haven't added (yet). */
  requests: Profile[]
}

/** Splits the rows about me. People I added who haven't added me back are in neither list. */
export function splitFriends(rows: FriendRow[], me: string): FriendLists {
  const addedByMe = new Set(rows.filter((r) => r.from.userId === me).map((r) => r.to.userId))
  const addedMe = rows
    .filter((r) => r.to.userId === me)
    .map((r) => r.from)
    .sort((a, b) => a.username.localeCompare(b.username))
  return {
    friends: addedMe.filter((p) => addedByMe.has(p.userId)),
    requests: addedMe.filter((p) => !addedByMe.has(p.userId)),
  }
}
