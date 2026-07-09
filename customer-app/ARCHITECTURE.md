# Application Architecture Document

## 1. Component Tree
Based on the application structure (`image_7110a7.png`), the component hierarchy is organized to promote reusability and clear separation of concerns:

```text
App
  ├── BrowserRouter
  └── Layout
        ├── Header (nav links)
        └── Routes
              ├── ListPage (Route: "/")
              │     └── CustomerList
              │           └── CustomerRow (one per customer)
              ├── AddPage (Route: "/add")
              │     └── CustomerForm (mode: "add")
              └── EditPage (Route: "/edit/:id")
                    └── CustomerForm (mode: "edit", pre-filled)
```

## 2. State Management Strategy
**Where will customer state live?**
To prevent deep prop-drilling across our routed pages, the global customer state will live in a **Context Provider** (`CustomerContext`) wrapping the main application routes. 
- The `ListPage` needs access to the array of customers to render the list.
- The `AddPage` and `EditPage` need access to functions that can mutate this data (add a new customer, update an existing one) and subsequently trigger a re-fetch or state update so the `ListPage` remains accurate.
- Alternatively, if using a server-state library like React Query or SWR in the future, the state would live in the custom hooks cache, but for a standard React implementation, Context is the optimal choice for this shared data.

## 3. CRUD Operations Management
**How will you manage CRUD operations?**
We will utilize **`useState` combined with helper functions** exposed through a custom hook. 
- While `useReducer` with typed actions is excellent for complex, highly interrelated local state, our primary source of truth is the backend JSON Server. 
- Therefore, our state primarily represents the *UI's view* of the backend data (loading status, error messages, and the current list of customers). Simple asynchronous helper functions (e.g., `createCustomer`, `updateCustomer`, `deleteCustomer`) that call the API and then update the local `useState` variables are sufficient, highly readable, and keep the application simple.

## 4. Custom Hooks
**What custom hooks will you need?**
To keep our UI components clean and focused strictly on rendering, data-fetching logic will be abstracted into custom hooks:
1. **`useCustomerApi`**: This hook will handle all communication with the JSON Server. It will encapsulate the `fetch` (or Axios) calls, manage `isLoading` and `error` states, and provide methods like `fetchCustomers`, `addCustomer`, `editCustomer`, and `removeCustomer`.
2. **`useCustomerContext`**: A simple wrapper around `useContext(CustomerContext)` to ensure components only access the context within a valid provider, throwing a helpful error if used improperly.

## 5. Form Handling (Add vs. Edit)
**How will the form handle both add and edit modes?**
We will use a **single, reusable `CustomerForm` component** that adapts based on the props passed to it.
- **Props**: It will accept a `mode` prop (`"add" | "edit"`) and an optional `initialData` prop of type `Customer`.
- **Add Mode**: When rendered on the `AddPage`, it receives `mode="add"` and no initial data. The form fields will initialize to empty strings. Upon submission, it triggers the POST request.
- **Edit Mode**: When rendered on the `EditPage`, it receives `mode="edit"` and the `initialData` fetched from the API based on the URL ID parameter. The form fields will pre-fill with this data. Upon submission, it triggers the PUT/PATCH request with the updated data.
- This approach adheres to the DRY (Don't Repeat Yourself) principle, ensuring validation logic and UI styling only need to be written and maintained in one place.
