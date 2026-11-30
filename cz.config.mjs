/**
 * @file czg commit prompt configuration for the dcdavidev/.github repository.
 * Documentation: https://cz-git.qbb.sh/config/
 */
import { definePrompt } from 'czg';
import { config } from '@dcdavidev/cz-config';

export default definePrompt({
  ...config,
  useEmoji: true,
});
