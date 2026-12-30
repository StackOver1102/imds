import * as migration_20261229_085250_initial from './20261229_085250_initial';
import * as migration_20261230_091738_profile_content from './20261230_091738_profile_content';

export const migrations = [
  {
    up: migration_20261229_085250_initial.up,
    down: migration_20261229_085250_initial.down,
    name: '20261229_085250_initial',
  },
  {
    up: migration_20261230_091738_profile_content.up,
    down: migration_20261230_091738_profile_content.down,
    name: '20261230_091738_profile_content'
  },
];
