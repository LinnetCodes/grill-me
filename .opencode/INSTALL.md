# grill-me for OpenCode

## Installation

Add the Git repository plugin to your OpenCode configuration:

```json
{
  "plugin": ["grill-me@git+https://github.com/LinnetCodes/grill-me.git"]
}
```

The configuration can be project-level (`opencode.json`) or global
(`~/.config/opencode/opencode.json`). Restart OpenCode after changing it.

The repository includes a root `package.json` whose `main` field points to the
OpenCode plugin entry:
`.opencode/plugins/grill-me.js`.

The plugin registers the repository's `skills/` directory, making these skills
available through OpenCode's native `skill` tool:

- `grilling`
- `grill-me`
- `grill-with-docs`
- `domain-modeling`

Use the skill tool to list available skills or load one by name.

## Pin a version

Use a tag or branch when a stable version is preferred:

```json
{
  "plugin": ["grill-me@git+https://github.com/LinnetCodes/grill-me.git#v1.0.0"]
}
```
