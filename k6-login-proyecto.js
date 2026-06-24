import http from 'k6/http';

export const options = {
	vus: 10,
	duration: '30s',
};

export default function () {

	const login = http.post(
		'http://localhost:8080/api/auth/login',
		JSON.stringify({
			"email": "admin@test.com ",
			"password": "admin1"
		}),
		{
			headers: {
				'Content-Type': 'application/json'
			}
		}
	);
}