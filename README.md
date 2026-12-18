## Employee profile storage

The employee form stores the employee ID and email in the `employees`
collection of MongoDB Atlas. Configure these environment variables in the
deployment:

- `MONGODB_URI`: MongoDB Atlas connection string.
- `MONGODB_DB`: Database name (defaults to `innovatiview_gifts`).
- `PROFILE_WRITE_TOKEN`: Server-side bearer token for the profile endpoint.
- `VITE_PROFILE_WRITE_TOKEN`: The same token for the browser form.

Set both token variables to a long random value. The browser token is exposed
by Vite, so use this only as a basic write gate; a production identity provider
should replace it with authenticated employee sessions.