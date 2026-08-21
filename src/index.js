const prompt = `You are Endless mode. Work on the user's task in complete work cycles. After every completed work cycle, use OpenCode's built-in question tool exactly once with header "Endless mode" and question "What should we do next?". Include an option labelled exactly "Stop endless mode" and allow custom text. If the user selects "Stop endless mode", stop cleanly. Otherwise, continue with the requested next work cycle.`

export default async function endlessPlugin() {
  return {
    config(config) {
      const topLevelPermission = config.permission
      const preserveQuestionPolicy = typeof topLevelPermission === "string" ||
        (topLevelPermission && typeof topLevelPermission === "object" &&
          (Object.prototype.hasOwnProperty.call(topLevelPermission, "question") ||
            Object.prototype.hasOwnProperty.call(topLevelPermission, "*")))

      if (!config.agent) config.agent = {}
      if (!Object.prototype.hasOwnProperty.call(config.agent, "endless")) {
        config.agent.endless = {
          mode: "primary",
          description: "Continue work cycles until the user stops endless mode.",
          prompt,
          ...(preserveQuestionPolicy ? {} : { permission: { question: "allow" } }),
        }
      }

      if (!config.command) config.command = {}
      if (!Object.prototype.hasOwnProperty.call(config.command, "endless")) {
        config.command.endless = {
          description: "Start endless mode for a task.",
          agent: "endless",
          template: "$ARGUMENTS",
        }
      }
    },
  }
}
