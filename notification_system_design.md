# Stage 1

## Approach
- Fetch notifications from the provided API using the authorization token.
- Assign each notification a priority weight:
	- Placement -> 3
	- Result -> 2
	- Event -> 1
- Sort notifications by:
	1. Priority weight, highest first
	2. Timestamp, most recent first
- Select and display the top 10 notifications.

## Handling Continuous Updates
- Notifications are dynamic, so the system can re-fetch the API response at regular intervals.
- Recompute the ranking on every refresh so newly received, high-priority notifications stay near the top.
- This keeps the output current without changing the ranking rules.

## Logging Strategy
- Log the key lifecycle events:
	- API fetch start
	- Sorting and top-10 selection
	- Output generation
	- Error handling
- Use a reusable middleware-style logging helper so the same pattern can be applied across backend operations.
