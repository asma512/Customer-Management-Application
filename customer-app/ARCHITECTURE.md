# Application Architecture Document

## 1. Component Tree
The application is organized to keep routing, layout, and data concerns separated while maximizing reuse.

```text
App
  ├── HashRouter
  └── CustomerProvider
        └── Layout
              ├── Header (nav links)
              └── ErrorBoundary
                    └── Routes
                          ├── CustomerListPage (Route: "/")
                          │     └── CustomerList
                          │           └── CustomerRow (per customer)
                          ├── AddCustomerPage (Route: "/add")
                          │     └── CustomerForm (initialData = empty)
                          └── EditCustomerPage (Route: "/edit/:id")
                                └── CustomerForm (initialData = customer)
```

## 2. Routing and Deployment
- The app uses **`HashRouter`** so the static GitHub Pages deployment does not depend on server-side route handling.
- The router paths are `#/`, `#/add`, and `#/edit/:id`.
- Vite is configured with `base: '/Customer-Management-Application/'` for GitHub Pages.
- The deployed site URL is `https://asma512.github.io/Customer-Management-Application/`.

## 3. State Management Strategy
Global customer data lives in a **React context provider** (`CustomerContext`) so all routed pages can access it without prop-drilling.
- `CustomerList`, `AddCustomer`, and `EditCustomer` all consume the same shared context.
- The provider exposes customer data, loading state, error state, and CRUD functions.
- This keeps pages focused on rendering and user interactions while the context hook handles data orchestration.

## 4. API and CRUD
**`useCustomerApi`** manages communication with the JSON Server API.
- Fetch customers on mount.
- Add new customers with `POST /api/customers`.
- Update customers with `PUT /api/customers/:id`.
- Delete customers with `DELETE /api/customers/:id`.

Each operation updates local state after the API call so the UI stays synced with the backend.

## 5. Custom Hooks
The app uses two custom hooks:
1. **`useCustomerApi`**
   - Handles fetch logic, error state, and loading state.
   - Returns `customers`, `isLoading`, `error`, and CRUD methods.
2. **`useCustomerContext`**
   - Wraps `useContext` for the customer context.
   - Ensures the hook throws a helpful error if used outside the provider.

## 6. Reusable Form Design
The `CustomerForm` component is reusable for both add and edit scenarios.
- It receives optional `initialData`.
- If `initialData` is provided, the form pre-fills with existing customer values.
- On submit, it validates fields and calls the provided `onSubmit` callback.
- A cancel button is available when `onCancel` is passed.

## 7. Error Handling
The application includes an **`ErrorBoundary`** component around the main route tree.
- It catches runtime rendering errors in child components.
- It displays a fallback UI with the error message.
- It provides a **Try Again** button to reset error state and recover.

## 8. Accessibility and UX
- Every form input has an associated `<label>` with `htmlFor` and an `id`.
- Validation errors are announced with text and `role="alert"`.
- Delete actions require user confirmation before removal.
- Table headings use proper `<thead>` and `<th scope="col">` markup.
- Links and buttons have descriptive accessible labels.

## 9. Notes on GitHub Pages
- The deployed GitHub Pages site is static, so the local JSON Server API is unavailable there.
- The app still demonstrates UI and routing in production, but API-backed customer data will only work locally.
- A fallback for unavailable API data is present in the deployed build.
