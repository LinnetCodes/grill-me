# grill-me

`grill-me` is a focused set of coding-agent skills for stress-testing plans,
designs, decisions, and ideas before implementation. It helps an agent ask
precise questions, resolve decisions one at a time, and establish shared
understanding before taking action.

The skills are based on [`mattpocock/skills`](https://github.com/mattpocock/skills).
Many thanks to **Matt Pocock** for creating and sharing such a useful set of
skills. This repository is an adaptation, not an original implementation: we
have selected and modified the skills for our own workflow. For example, the
domain-modeling skill keeps generated context documents and ADRs together
under `domain_models/` for easier management.

## Included skills

- `grill-me` - Start a relentless interview about a plan or design.
- `grilling` - Stress-test a plan or design one decision at a time.
- `grill-with-docs` - Grill a plan while maintaining domain documentation.
- `domain-modeling` - Build a project's domain language and record durable decisions.

## Repository structure

```text
.
├── plugin.json                       # GitHub Copilot
├── package.json                      # OpenCode package entry
├── .claude-plugin/plugin.json        # Claude Code
├── .codex-plugin/plugin.json         # Codex
├── .zcode-plugin/plugin.json         # ZCode
├── .agents/plugins/marketplace.json  # Codex marketplace
├── .github/plugin/marketplace.json   # GitHub Copilot marketplace
├── .opencode/
│   ├── INSTALL.md
│   └── plugins/grill-me.js           # OpenCode adapter
└── skills/
```

## Claude Code

### Install

Clone the repository and load it as a local plugin:

```bash
git clone https://github.com/LinnetCodes/grill-me.git
claude --plugin-dir ./grill-me
```

To use the plugin in a session, invoke:

```text
/grill-me:grill-me
```

### Uninstall

Stop passing `--plugin-dir ./grill-me` to Claude Code. To remove the local
checkout as well:

```bash
Remove-Item -Recurse -Force .\grill-me
```

On macOS or Linux, use `rm -rf ./grill-me`.

### Update

Pull the latest changes and start a new Claude Code session:

```bash
git -C ./grill-me pull --ff-only
claude --plugin-dir ./grill-me
```

## Codex

### Install

Add this repository as a Codex marketplace:

```bash
codex plugin marketplace add LinnetCodes/grill-me
codex plugin install grill-me@grill-me-marketplace
```

The repository includes `.codex-plugin/plugin.json` and
`.agents/plugins/marketplace.json` for this workflow.

### Uninstall

```bash
codex plugin marketplace remove grill-me-marketplace
```

If Codex asks whether to remove installed plugins from the marketplace, confirm
the removal.

### Update

Refresh the marketplace and update the plugin:

```bash
codex plugin marketplace upgrade grill-me-marketplace
codex plugin update grill-me
```

## ZCode

### Install

Open ZCode's plugin manager and install from this Git repository:

```text
https://github.com/LinnetCodes/grill-me.git
```

The `.zcode-plugin/plugin.json` manifest registers the repository's `skills/`
directory.

### Uninstall

Open ZCode's plugin manager, find `grill-me`, and choose **Uninstall**. Confirm
the removal when prompted.

### Update

Open ZCode's plugin manager, select `grill-me`, and choose **Update**. If the
manager does not offer an update action, uninstall the plugin and install the
repository URL again.

## GitHub Copilot CLI

### Install

Register the repository marketplace and install the plugin:

```bash
copilot plugin marketplace add LinnetCodes/grill-me
copilot plugin install grill-me@grill-me-marketplace
```

This is the recommended installation method. The repository's marketplace was
verified with GitHub Copilot CLI and exposes four skills.

Direct installation also works:

```bash
copilot plugin install LinnetCodes/grill-me
```

However, Copilot CLI currently warns that direct plugin installs from
repositories will be deprecated. Prefer the marketplace method above.

### Uninstall

```bash
copilot plugin uninstall grill-me@grill-me-marketplace
```

If it was installed from the marketplace and the marketplace is no longer
needed, remove it too:

```bash
copilot plugin marketplace remove grill-me-marketplace
```

### Update

```bash
copilot plugin update grill-me@grill-me-marketplace
```

To refresh the marketplace catalog first:

```bash
copilot plugin marketplace update grill-me-marketplace
copilot plugin update grill-me@grill-me-marketplace
```

## OpenCode

### Install

Add the Git-backed plugin to the `plugin` array in your OpenCode project
configuration (`opencode.json`) or global configuration
(`~/.config/opencode/opencode.json`):

```json
{
  "plugin": [
    "grill-me@git+https://github.com/LinnetCodes/grill-me.git"
  ]
}
```

Restart OpenCode. The OpenCode adapter registers the repository's root
`skills/` directory with OpenCode's native `skill` tool.

For the same instructions in a format intended for OpenCode to fetch, see
[`.opencode/INSTALL.md`](./.opencode/INSTALL.md).

### Uninstall

Remove the `grill-me@git+https://github.com/LinnetCodes/grill-me.git` entry from
the OpenCode configuration and restart OpenCode.

### Update

Restart OpenCode to let it refresh the Git-backed package. If the installed
version remains cached, remove the plugin entry, restart OpenCode, add the
entry again, and restart once more. Pin a release when reproducibility matters:

```json
{
  "plugin": [
    "grill-me@git+https://github.com/LinnetCodes/grill-me.git#v1.0.0"
  ]
}
```

## License

This adaptation is released under the MIT License. See [LICENSE](./LICENSE).
