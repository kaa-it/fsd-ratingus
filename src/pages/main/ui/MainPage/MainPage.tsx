import { Link } from "react-router"
import { ROUTES } from "../../../../shared"

export const MainPage = () => {
	return (
		<div>
			<h1>Main Page</h1>
			<Link to={ROUTES.profile.index}>Profile</Link>
		</div>
	)
}