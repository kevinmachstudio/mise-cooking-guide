import Offline from './offline'
import PassportLists from './passport-lists'

export default function Page() {
  return <main className="dining-page">
    <Offline />
    <header><h1>Bites &amp; Detours</h1></header>
    <PassportLists />
  </main>
}
