import test from "node:test"
import assert from "node:assert/strict"
import plugin from "../src/index.js"

const load = async (config = {}) => {
  const hooks = await plugin({})
  hooks.config(config)
  return config
}

test("exports only the default plugin and registers agent and command", async () => {
  const module = await import("../src/index.js")
  assert.deepEqual(Object.keys(module), ["default"])

  const config = await load()
  assert.equal(config.agent.endless.mode, "primary")
  assert.equal(config.agent.endless.permission.question, "allow")
  assert.equal(config.command.endless.agent, "endless")
})

test("preserves agent and command collisions independently", async () => {
  const agent = { mode: "subagent", prompt: "existing" }
  const command = { template: "existing" }
  const config = await load({ agent: { endless: agent }, command: { endless: command } })
  assert.strictEqual(config.agent.endless, agent)
  assert.strictEqual(config.command.endless, command)

  const agentConfig = await load({ agent: { endless: agent } })
  assert.strictEqual(agentConfig.agent.endless, agent)
  assert.equal(agentConfig.command.endless.agent, "endless")

  const commandConfig = await load({ command: { endless: command } })
  assert.equal(commandConfig.agent.endless.mode, "primary")
  assert.strictEqual(commandConfig.command.endless, command)
})

test("is idempotent", async () => {
  const config = await load()
  const agent = config.agent.endless
  const command = config.command.endless
  const hooks = await plugin({})
  hooks.config(config)
  assert.strictEqual(config.agent.endless, agent)
  assert.strictEqual(config.command.endless, command)
})

test("preserves explicit global question policies", async () => {
  for (const permission of ["allow", { question: "deny" }, { "*": "ask" }]) {
    const config = await load({ permission })
    assert.equal(config.agent.endless.permission, undefined)
  }
})

test("includes required prompt and command text", async () => {
  const config = await load()
  assert.match(config.agent.endless.prompt, /exactly once/)
  assert.match(config.agent.endless.prompt, /header "Endless mode"/)
  assert.match(config.agent.endless.prompt, /question "What should we do next\?"/)
  assert.match(config.agent.endless.prompt, /option labelled exactly "Stop endless mode"/)
  assert.match(config.command.endless.template, /\$ARGUMENTS/)
})
