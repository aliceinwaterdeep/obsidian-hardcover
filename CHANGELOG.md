# Changelog

### Added

- Filename templates now support chaining the `lower`, `upper`, `first`, and `replace` filters.

## 2.3.1

### Fixed

- Lists are now fetched in pages of 100. Previously only the first 100 lists (sorted alphabetically) were included, so books in lists past that cutoff were missing those lists in their notes.

## 2.3.0

### Added

- New `{{dateAdded}}` template variable for the date a book was added to your library.

### Changed

- Migrated the settings tab to Obsidian's declarative settings API. Settings now appear in Obsidian's plugin settings search.
- **Requires Obsidian 1.13.0 or later**

## 2.2.0

### Added

- Support for the new Paused status.
- New field in the Debug section to sync one or more specific books by Hardcover book ID (comma-separated), regardless of the status filter. It doesn't affect the last sync timestamp used for regular syncs. Useful for fixing a book that didn't sync correctly without having to modify the timestamp by hand.

### Changed

- Reviews now use Hardcover's new `review_markdown` field so your review will keep all the formatting you added. One exception is spoilers: the spoiler markers (`||text||`) are stripped as they are not supported by Obsidian.

### Fixed

- Rereads are now only counted when a read has a finish date. A book you started but haven't finished/haven't DNFed no longer affects `totalReads`, `readYears`, or the first/last read dates.
- Resolved a batch of Dependabot security alerts by updating transitive dev/build dependencies. The plugin has no runtime dependencies, so none of these were ever affecting users.

## 2.1.0

### Added

- New variables {{bookId}} and {{editionId}} available in both filename and body templates.

#### Fixed

- General code cleanup and improvements. No change in functionality.

### Fixed

- Improved the informational texts in the settings UI for better clarity.

## 2.0.0

### ⚠️ Breaking Changes

Major update with **automatic migration**. Your settings will be converted to the new format with no data loss. Notes will look identical after upgrade.
A backup of your data is always recommended in case of issues.

See [V2 Migration](docs/v2-migration.md) for migration details.

### Added

- **Customizable template** with variables for complete control over the note frontmatter and body
- **Custom properties**: you can add custom properties and values (e.g. tags) in your template and they will be added to all notes
- **Split book/edition data**: use both sources in the same note
- **Global wikilink settings**: apply to both frontmatter and body

### Changed

- Settings structure updated to support template system
- Frontmatter toggles replaced by note template
- Quotes format and status mapping moved to dedicated settings
- Filename template syntax changed from `${}` to `{{}}` for consistency with most Obsidian plugins

Huge thanks to @wolleydev & @cjmedia who requested this feature!

## 1.9.0

### New

- **BREAKING**: Requires Obsidian 1.11.1 or later
- Migrated to SecretStorage API for secure API key management
- API keys are now stored encrypted via Obsidian's SecretStorage instead of plain text
- Existing API keys will be automatically migrated to SecretStorage on first load
- .env file is still supported as before

### Optimizations

- Used MetadataCache API for frontmatter extraction (Obsidian best practice)

## 1.8.1

Fixed some inconsistencies in the settings UI after Obsidian introduced UI changes with version 1.11.

## 1.8.0

- Quotes sync: you can now sync your Hardcover reading journal quotes to your book notes. You can choose between blockquote or callout format. Thanks to @cln.e on Hardcover Discord for the suggestion!
- Custom section headings: you can now customize the heading text for review and quotes sections.
- Folder organization control: you now have the option to disable "Auto-organize notes" in the grouping options to preserve your own manual folder organization you made after syncing. When disabled, existing notes stay in their current folders while still updating metadata and filenames. New books always follow your grouping settings. Thanks to @coffeemonk for the suggestion!

## 1.7.0

### New

- Frontmatter Preservation: you can now add custom properties to your book notes and they will be preserved during syncs.
- Sync by status: you can now decide to sync only specific statuses (Want to Read, Currently Reading, Read, or DNF). Syncs everything by default (no changes for existing users).

### Fixes

- Target folders are now searched recursively, so notes are correctly updated instead of recreated when using grouping options
- Better sanitization in place for names ending with a space or a dot

### Optimizations

- Initial queries to fetch user library info are now combined to reduce the number of API calls
- Added retry logic for status code 429
- Faster sync lookups thanks to note indexing improvements

Huge thanks to @escidmore for her work on all the above!

## 1.6.0

- New: Added grouping options for books with missing or multiple authors
- Handle common suffixes in author name to improve directory organization
- Fix empty release year in note filename

## 1.5.1

- Improvements to comply with Obsidian plugin review guidelines
- Due to the changes, plugin is now mobile compatible (removed desktop-only restriction)
- Improved performance by leveraging Obsidian's metadata cache
- Improved code quality

## 1.5.0

- New: Added support for ISBN-10 and ISBN-13 fields
- New: Added 'Last Name, First Name' format option for author directories
- Added a workaround for imperfect Hardcover metadata where author's role is author's own name
- Thanks to @coffeemonk!

## 1.4.0

- New: Lists field support - display your Hardcover lists in book notes
- Lists can be formatted as wikilinks to create linked notes
- Lists field is disabled by default, enable it in settings
- Thanks to @sisypheand for the suggestion!

## 1.3.2

- Refactored wikilink formatting to apply only during note generation for clean directory names (improved from 1.3.1 hotfix)

## 1.3.1

- Fixed an issue where enabling both wikilinks and grouping would cause directory names to be formatted as `[[wikilinks]]`

## 1.3.0

- New: Directory organization feature: group books by author, series, or author → series
- Choose your preferred structure in the settings
- Only affects newly synced books. Existing notes remain in place
- Use first author/series for books with multiple entries
- Thanks to @imcompiling for the suggestion!

## 1.2.0

- **New:** Wikilink support for authors, contributors, series, publisher, and genres
- Individual toggles per field in settings, disabled by default
- Thanks to @Saorsa32 for the suggestion!

## 1.1.2

- Removing logs to comply with Obsidian's guidelines. No functional changes

## 1.1.1

- Improvements to comply with Obsidian's review. No functional changes

## 1.1.0

- Plugin ID changed from `obsidian-hardcover` to `hardcover` to comply with Obsidian rules
- **Action required:** Users upgrading from v1.0.x must delete old folder and restore settings ([see README](README.md#updating-from-versions-before-110))
- Updated plugin description to remove "Obsidian" reference as per Obsidian guidelines
- Replaced `innerHTML` usage with DOM API methods

## 1.0.3

- Updated UI text to follow Obsidian's style guidelines (sentence case, headings)
- Replaced `Vault.modify` with `Vault.process` for better file handling during sync
- Reduced console logs noise in production

## 1.0.2

- Updated plugin metadata. No functional changes

## 1.0.1

- Added support for loading API token from `.env` file as alternative to plugin settings (thanks to @imcompiling for the suggestion!)
- Marked as desktop-only due to Node.js API usage (mobile users can still access synced notes)
- Added quick links to GitHub repo and issues in settings
- Changed license from MIT to GPL-3.0 to ensure continued open source development

## 1.0.0 - Initial Release

- Sync your Hardcover library to Obsidian notes
- Configurable metadata fields
- Custom filename templates
- Preserve user notes below delimiter line
- Command palette and ribbon icon for easy access
