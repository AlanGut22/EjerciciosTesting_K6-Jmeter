import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
	vus: 20,
	duration: '30s',
};

export default function () {

	const login = http.post(
		'https://fakestoreapi.com/auth/login',
		JSON.stringify({
			username: 'mor_2314',
			password: '83r5^_'
		}),
		{
			headers: {
				'Content-Type': 'application/json'
			}
		}
	);

	http.get('https://fakestoreapi.com/products');

	http.get('https://fakestoreapi.com/products/1');

	sleep(1);
}