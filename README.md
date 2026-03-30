# AYNTECH Roadmap Clone

This folder contains a rebuilt clone of the source page at:
- `file:///C:/Users/b4903/Desktop/AyntechAI/ayntech-roadmap.html`

The clone preserves the same UI, structure, interactions, and localStorage behavior.

## Project Structure

- `clone/index.html` : page markup and structure
- `clone/assets/css/styles.css` : exact styling
- `clone/assets/js/data.js` : phase/task data and status labels
- `clone/assets/js/store.js` : localStorage state management
- `clone/assets/js/ui.js` : rendering + modal interactions
- `clone/assets/js/main.js` : app bootstrap and global bindings for inline handlers

## Run Locally

1. Open `clone/index.html` directly in a browser, or
2. Serve the folder using a local static server (recommended):
   - Python: `python -m http.server 5500`
   - Then open `http://localhost:5500/clone/`

## Notes

- Storage key is unchanged: `ayntech-roadmap`
- This ensures previous task statuses/notes continue to work exactly the same.
