# opencode-endless

> [!WARNING]
> The entire project—including code, tests, and docs—was made entirely by AI. Please review it before use.

An OpenCode plugin that runs repeatable work cycles and asks what to do next.

## Install

```sh
opencode plugin --global opencode-endless@github:4our4ace/opencode-endless#v1.0.0
```

Restart OpenCode after installing so it loads the plugin.

## Use the agent

`endless` is a primary agent. Select it, then start a normal prompt. `/endless <task>` is an optional shortcut that starts the same agent with a task.

After each completed work cycle, Endless mode asks `What should we do next?`. Select **Stop endless mode** to finish, or enter custom text for the next task.

Endless mode does not guarantee task completion, prevent errors, or replace user review. It only coordinates successive work cycles through OpenCode's built-in question tool.

The plugin adds `permission.question: "allow"` only to its new agent when the global config does not already define a top-level question policy. Existing agents, commands, permissions, models, providers, MCP servers, and the default agent are preserved.

## Update

```sh
opencode plugin --global --force opencode-endless@github:4our4ace/opencode-endless#v<latest-tag>
```

Replace `<latest-tag>` with the newest release tag.

## Remove

Remove the `opencode-endless` entry from the `plugin` array in OpenCode's global config, then restart OpenCode.
