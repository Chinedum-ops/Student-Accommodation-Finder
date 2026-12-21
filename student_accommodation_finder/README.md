# Havenly — Student Accommodation Finder UI

A static, responsive multi-page frontend made with HTML5 and CSS3 only.

## Pages
- `index.html` — landing page
- `register.html` — registration
- `login.html` — login
- `properties.html` — property listing and filter UI
- `property-details.html` — property details
- `manage-properties.html` — property management, add and edit form layouts

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Important integration notes
- This is a UI prototype. Forms use placeholder `action="#"` values and do not submit to an API yet.
- Search/filter controls are visual form controls; connect their values to your API with JavaScript.
- The edit/remove controls are interface placeholders. Implement ownership checks and CRUD requests on your backend.
- Replace sample property text, images, prices and profile details with API data.
- The sample image URLs load from Unsplash and require an internet connection.
- For production, validate all input on the server, authorize every property update/delete, and avoid exposing private contact details publicly.
