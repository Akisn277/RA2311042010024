# Stage 1

## Priority Logic
- Weight: Placement > Result > Event
	- Placement = 3
	- Result = 2
	- Event = 1
- Recency sorting:
	1. Higher weight first
	2. Newer timestamps first

## Approach
- Fetch notifications from the external API using the authorization token (via backend proxy).
- Apply priority weight mapping and recency ordering.
- Select the top 10 notifications for display.

## Architecture
Frontend -> Backend -> External API

Why a backend proxy is used:
- CORS: browser requests to the external API are blocked without proper CORS headers.
- Security: tokens and upstream URLs stay on the server side, not exposed in the browser.

## Logging Middleware
Purpose:
- Centralize logs for fetch, sorting, and error events across services.

Where used:
- Backend request flow (fetch start, sort completion, error handling).

Example logs:
- "Fetching notifications"
- "Sorting completed"
- "Error: Failed to fetch notifications"

# Stage 2 (Frontend)

## Filtering
- Filter by notification type (All, Event, Result, Placement).

## Pagination
- Page controls allow navigating through results.

## Responsive UI
- Controls stack on small screens and align inline on larger screens.
- Cards resize with flexible layout and responsive typography.

## Viewed vs New
- Viewed items are visually de-emphasized after user interaction.
- New items are highlighted when created within the last hour.

# Scalability

## Continuous Notifications
- Backend can be polled periodically or triggered by refresh to keep data current.
- Sorting logic remains stable while allowing newly arrived high-priority items to surface.
