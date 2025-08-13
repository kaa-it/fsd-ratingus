import { Link } from "react-router"
import { ROUTES } from "@shared/routes"

export const RatingPage = () => {
	return (
		<div>
			<h1>Raiting Page</h1>
			<Link to={ROUTES.profile.index}>Profile</Link>
		</div>
	)
}