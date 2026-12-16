- Keep theme surfaces and contrast in semantic CSS tokens and apply user-selected accents through the settings hook, because every view must remain readable across themes.
- Share whole-word, type-aware category matching across transaction entry and imports; preserve manual and receipt categories so suggestions cannot change direction or override stronger evidence.
- Erase financial records through the service-role-only transactional erasure function after validating the caller; pause local persistence and invalidate in-flight reads before deletion so stale caches cannot restore erased data.
- Extract receipt payment evidence in the existing scan function and apply recognized methods in the transaction form, because scanning should prefill without guessing when evidence is absent.- In-app update notice: src/components/UpdatePrompt.tsx APP_VERSION must equal public/version.json version; bump both and write notes (5 languages) on every user-facing release — why: deployed clients compare against the live version.json to prompt reloads.
- Custom categories sync to the custom_categories table (local cache + cloud) because browser storage can be evicted.

- Keep the desktop sidebar and mobile dock in LiquidTabBar, using the same view list; style the app shell with semantic surface tokens so themes and navigation remain consistent.
