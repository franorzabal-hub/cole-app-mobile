## 2026-01-18 - Pull to Refresh for Data Reset
**Learning:** In prototype/demo apps where backend state is mocked locally, users often delete items to test interactions and then get stuck with an empty list. Pull to Refresh provides a natural, familiar gesture to "reload" the initial data state without needing to restart the application.
**Action:** Always implement `RefreshControl` on `FlatList` components in demo apps that resets local state to its initial values.
