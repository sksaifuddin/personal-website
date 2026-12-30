import BouncyTitle from '../components/BouncyTitle.jsx'
import { Link } from '../router.jsx'

export default function NotFound() {
  return (
    <>
      <BouncyTitle text="nothing here" />
      <p>i have not figured out what to put on this page either.</p>
      <p>
        <Link className="jump" to="/">
          <span aria-hidden="true">←</span> take me home
        </Link>
      </p>
    </>
  )
}
