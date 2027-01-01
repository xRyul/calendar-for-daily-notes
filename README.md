# Calendar for Daily Notes
Calendar for daily notes with grouped lists view, created-on-day notes and attachments, color tags, custom titles, and optional gemma3 title generation.  

![Obsidian_NGf9Of9P0m](https://github.com/user-attachments/assets/2a644979-e9d7-40d7-983a-504801d79875)

### Features / What’s different:
- **List view** - a new collapsible panel showing daily notes in a hierarchical tree with:

    <p align="center">
      <img width="350" alt="image" src="https://github.com/user-attachments/assets/46ff7a05-ddbc-40bb-9ebf-cea3e4357dac" />
    </p>

    - 6 grouping presets: Year, Year→Month, Year→Month Name, Year→Month #-Name, Year→Quarter, Year→Week
      <img width="990" alt="image" src="https://github.com/user-attachments/assets/2fbc06bc-a492-4667-8966-3ce20a006d29" />
      ![Obsidian_XMMou6lC47](https://github.com/user-attachments/assets/5d23e075-335d-4401-bb5b-79cfa16a3391)
    - Sorting: Newest→Oldest or Oldest→Newest
      ![Obsidian_hHJ9hfdC3a](https://github.com/user-attachments/assets/33ca1c6f-1b98-4183-bfbc-25e76a01a6e5)
    - Min word filter: Hide daily notes below a word count threshold
      ![Obsidian_XcieJKgR2Z](https://github.com/user-attachments/assets/a82d610f-b590-4f64-8876-3aa4d887befb)
    - Created-on-day items: Shows notes and attachments created on each day (by file creation time), even without a daily note
      ![Obsidian_urZIzTYEvg](https://github.com/user-attachments/assets/1d9c08c3-9772-497d-947d-e607412249ef)
    - Count badges: Optional display of daily note counts on group headers
      ![Obsidian_w7Twxgd2OF](https://github.com/user-attachments/assets/50d9e688-b464-4f22-9f22-dad628c2c057)
- Custom Titles for Daily Notes
    - Manually add/edit a custom title suffix per day (stored in plugin data, not file name)
      ![Obsidian_nc1OMYcjyp](https://github.com/user-attachments/assets/dba1ad35-2bb5-4734-91f0-9dc1ce9dda46)
    - Click the pencil icon on any day row to edit inline
- Color Tags
    - Right-click any day row or file to assign one of 8 colors (red, orange, yellow, green, blue, purple, pink, gray)
      ![Obsidian_4QPu8IIZ3y](https://github.com/user-attachments/assets/656836e7-086d-46ac-b2d5-f554672b7ea7)
    - Colors display as a subtle background highlight
- Optional local title generation
    - When enabled, each daily note row in List view shows a small refresh icon to generate/update the title. Generates 3 keywords + 1-sentence description from note content
    - Uses Ollama by default, or a local OpenAI-compatible server such as LM Studio
    - Cached by file mtime (regenerates only when content changes)
    - Generated titles are stored in plugin data (it **does not rename files**)
- UI Enhancements
    - Zoom controls: Separate zoom sliders for calendar (default 130%) and list view (default 95%)
    - Remember view state: Optional persistence of displayed month, list open/closed state, and expanded groups across restarts
    - Responsive scaling: Calendar auto-scales in narrow sidebars

## Use LM Studio for titles

1. Start the local server with a model that supports JSON Schema output.
2. In List view, open settings, enable **Local titles** and choose **OpenAI-compatible (local)**. The default base URL is `http://127.0.0.1:1234/v1`. Keep the API prefix but omit `/models` and `/chat/completions`.
3. Click **Check** after loading a model, select its ID, then click the refresh icon beside a daily note. If the list is empty, confirm that the local server exposes the model at `/v1/models`.
4. To switch back, choose **Ollama**. Its saved URL and model are independent.

## Network & privacy
- Title generation is off by default. Checking the model list sends no note text. Generating a title sends the prepared note to the selected server. Use a trusted local server without redirects.
- Ollama defaults to `http://127.0.0.1:11434`. **Pull** is only available for Ollama and can download `gemma3:4b` through its registry.
- The compatible option accepts loopback addresses only (`127.0.0.1`, `localhost`, or `[::1]`). It requires a server that accepts requests without an API key. It never switches to Ollama on failure.
- Changing providers keeps existing titles. Refresh an individual title to regenerate it with the new model.

## Credit

Fork of [Liam Cain’s **Calendar**](https://github.com/liamcain/obsidian-calendar-plugin) plugin for Obsidian.
