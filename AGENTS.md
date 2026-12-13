# Architecture rules

- Keep wiki heading emphasis in a dedicated table-of-contents component with a sequential-state hook, so scrolling and clicking share the same intermediate-heading transitions.
- Keep homepage-specific theme overrides scoped to `.home-page` and its informational sections in focused components, so redesigns do not alter tools or administration.