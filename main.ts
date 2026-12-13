const { copyFileSync, mkdirSync } = require('node:fs')
const { join } = require('node:path')

const output = process.env.MAKEFUN_OUTPUT_DIR || '/output'
mkdirSync(output, { recursive: true })
copyFileSync(join(__dirname, 'entry.png'), join(output, 'entry.png'))
