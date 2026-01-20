# Palette's Journal

## 2024-05-24 - Pull to Refresh for Data Reset
**Learning:** Native lists (FlatList/SectionList) without swipe-to-delete often rely on icon buttons. But resetting mock data is a common pain point. "Pull to Refresh" is an intuitive, standard gesture that users expect for refreshing data, and it repurposes perfectly for "resetting" local mock state without cluttering the UI with "Reset" buttons.
**Action:** Always verify if `RefreshControl` is implemented on list views, especially for prototypes or apps with local state, to provide an easy "reset" mechanism. Ensure `title`, `tintColor`, and `titleColor` are set for iOS accessibility and visibility.
