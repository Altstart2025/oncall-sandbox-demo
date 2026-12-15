// Advisory contract: accepts feed v2 (risk_level, alt_band) and feed v3 (severity.level, altitude).
// A record that matches neither is rejected (fail closed).
export const RISK_LEVELS = new Set(["low", "elevated", "high"]);

export class ContractError extends Error {
  constructor(message) {
    super(message);
    this.name = "ContractError";
  }
}

export function validateAdvisory(advisory) {
  if (typeof advisory?.id !== "string") throw new ContractError("id missing");
  // Accept v2 risk_level or v3 severity.level
  const level = advisory.risk_level ?? advisory.severity?.level;
  if (!RISK_LEVELS.has(level)) {
    throw new ContractError(`risk_level missing or invalid on ${advisory.id}`);
  }
  // Accept v2 alt_band or v3 altitude
  const band = advisory.alt_band ?? advisory.altitude;
  if (typeof band !== "string") throw new ContractError(`alt_band missing on ${advisory.id}`);
  return advisory;
}
