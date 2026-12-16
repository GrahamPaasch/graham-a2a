export * from "./schemas.js";
// TaskStatus and AgentCard come from ./schemas (inferred from the zod schemas,
// so the types cannot drift from validation). ./types repeats them by hand, and
// re-exporting both made `tsc` fail with TS2308, so only its other types are
// re-exported here.
export type {
  JSONRPCRequest,
  JSONRPCSuccess,
  JSONRPCError,
  JSONRPCResponse,
  Skill,
} from "./types.js";
