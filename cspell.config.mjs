/**
 * @file CSpell configuration for the repository.
 */

import recommended from '@dcdavidev/cspell-config/configs/recommended';

export default {
  ...recommended,
  // Names of the projects listed in profile/README.md.
  words: [...(recommended.words ?? []), 'dropdx', 'wnodex'],
};
