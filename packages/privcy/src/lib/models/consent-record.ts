import type { ConsentRecordMethod } from '@lib/types';

/**
 * Consent record.
 * A anonymous record of:
 * - What the user consented to.
 * - When they did it.
 * - What method (allow all, reject, etc).
 */
export class ConsentRecord {
  constructor(
    public readonly timestamp: Date,
    public readonly hash: string,
    public readonly choices: Record<string, boolean>,
    public readonly method: ConsentRecordMethod,
  ) {}

  public toJSON() {
    return {
      timestamp: this.timestamp.toISOString(),
      hash: this.hash,
      choices: this.choices,
      method: this.method,
    };
  }

  public toString() {
    return JSON.stringify(this.toJSON());
  }
}
