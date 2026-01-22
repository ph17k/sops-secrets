import * as core from '@actions/core'
import * as exec from '@actions/exec'
import YAML from 'yaml'
import { flatten } from './flatten.js'

async function decrypt(filepath) {
  core.info(`Decrypting secrets file at path: ${filepath}`)

  let output = ''
  const options = {
    listeners: {
      stdout: (data) => {
        output += data.toString()
      }
    },
    silent: true
  }
  await exec.exec('sops', ['decrypt', filepath], options)
  return output
}

function parseSecrets(decryptedString) {
  const secrets = YAML.parse(decryptedString)
  const flatSecrets = flatten(secrets)
  return flatSecrets
}

function setOutputs(secrets) {
  for (const [key, value] of Object.entries(secrets)) {
    core.info(`Setting output for key: ${key}`)
    const cleanValue = value.toString()
    //core.setSecret(value)
    core.setOutput(key, cleanValue)
  }
}

try {
  const filepath = core.getInput('path', { required: true })

  const decryptedString = await decrypt(filepath)
  const secrets = parseSecrets(decryptedString)
  setOutputs(secrets)

  core.info('Secrets read successfully')
} catch (error) {
  core.setFailed(error.message)
}
