import config from '@payload-config'
import { getPayload } from 'payload'
import { seed } from './index'

await seed(await getPayload({ config }))
process.exit(0)
