/**
 * Create iframe broadcast channel.
 *
 * @author Simon Lagerlöf <contact@smn.codes>
 * @license BSD-3-Clause
 * @copyright 2024 Simon Lagerlöf
 */

import { BROADCAST_CHANNEL } from '@lib/constants';

export default function iframeBroadcastChannel(): BroadcastChannel {
  return new BroadcastChannel(BROADCAST_CHANNEL);
}
