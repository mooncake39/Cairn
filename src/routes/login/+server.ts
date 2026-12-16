import { redirect } from '@sveltejs/kit';

/** The login page moved to `/`; old links and bookmarks still land there. */
export const GET = ({ url }) => redirect(308, `/${url.search}`);
