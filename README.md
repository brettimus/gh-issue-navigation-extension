# GitHub PR List Navigation

A simple Chrome extension that adds keyboard navigation to GitHub's `/pulls` pages.

## Shortcuts

| Shortcut | Action |
|----------|--------|
| `oi1`-`oi9` | Open PR 1-9 in same tab |
| `oi1`-`oi9` + Shift | Open PR 1-9 in new tab |
| `ii1`-`ii9` | Focus PR 1-9 title (then Enter to open) |

## Installation

1. Clone this repository
2. Go to `chrome://extensions` in Chrome
3. Enable **Developer mode** (toggle in top right)
4. Click **Load unpacked**
5. Select this folder

## Usage

Navigate to any GitHub `/pulls` page (e.g., `github.com/owner/repo/pulls`) and use the shortcuts above.

The shortcuts only work when you're not focused on an input field or textarea.

## Development

After editing `content.js`:
1. Go to `chrome://extensions`
2. Click the refresh icon on the extension
3. Refresh the GitHub page you're testing
