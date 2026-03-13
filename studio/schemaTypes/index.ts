import {project} from './documents/project'
import {person} from './documents/person'
import {settings} from './documents/settings'
import {blockContent} from './objects/blockContent'
import {link} from './objects/link'

export const schemaTypes = [
  // Documents
  project,
  person,
  settings,
  // Objects
  blockContent,
  link,
]
