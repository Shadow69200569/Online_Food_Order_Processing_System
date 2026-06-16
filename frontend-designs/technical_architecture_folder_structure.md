# Online Food Order Processing System - Project Structure & Strategy

## Component Hierarchy
- `App.js`: Root container with Routing and Global State.
- `layouts/MainLayout`: Shared layout with `SideNavBar` and `TopAppBar`.
- `services/api.js`: Centralized Axios instance with base URL and error interceptors.
- `hooks/useOrders.js`: Custom hook for fetching orders and handling 2s polling logic.
- `components/`:
    - `OrderForm`: Validated form with loading/success/error states.
    - `OrderTable`: Professional data table for displaying order lists.
    - `StatusStepper`: Horizontal timeline visualizing the PLACED → DELIVERED workflow.
    - `StatusBadge`: Chip component mapping status strings to design system colors.
    - `UI/`: Reusable buttons, inputs, and alert components.

## State Management Strategy
- **Local State**: `useState` for form inputs, validation errors, and individual component UI toggles.
- **Global/Server State**: `useEffect` with `setInterval` (2000ms) for polling the `/api/orders` endpoint. Data is stored in a top-level context or custom hook to ensure the Dashboard and Timeline stay in sync.
- **Loading/Error States**: Centralized handling in the `useOrders` hook to provide consistent feedback across the UI.

## API Integration Layer
- **GET /api/orders**: Returns a list of all orders with current timestamps and statuses.
- **POST /api/orders**: Sends `{ customerName, foodItem, amount }`. Returns the newly created order object with ID and initial 'PLACED' status.
- **Interceptors**: Axios interceptors handle global error logging (e.g., 500 errors) to trigger toast notifications.

## Responsive Design
- **Desktop First**: Optimized for technical demonstrations on large screens.
- **Layout**: Flexible CSS Grid for the dashboard (Sidebar + Main Content).
- **Mobile Fallback**: Stacked form fields and scrollable data tables for smaller viewports.