import path from "path"
import { fileURLToPath } from "url"

const pluginDirectory = path.dirname(fileURLToPath(import.meta.url))
const skillsDirectory = path.resolve(pluginDirectory, "../../skills")

export const GrillMePlugin = async () => {
  return {
    config: async (config) => {
      config.skills = config.skills || {}
      config.skills.paths = config.skills.paths || []

      if (!config.skills.paths.includes(skillsDirectory)) {
        config.skills.paths.push(skillsDirectory)
      }
    },
  }
}
