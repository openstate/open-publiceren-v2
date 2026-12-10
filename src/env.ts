import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	CORS_ORIGIN: { static: true },
	PUBLIC_IS_WIP: { public: true, static: true }
});
