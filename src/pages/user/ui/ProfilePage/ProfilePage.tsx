import { Link } from "react-router"
import { ROUTES } from "@shared/routes"

export const ProfilePage = () => {
	return (
		<div>
			<h1>User Page</h1>
			<Link to={ROUTES.profile.index}>Profile</Link>
		</div>
	)
}