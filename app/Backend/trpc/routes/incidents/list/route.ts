import { protectedProcedure } from "../../../create-context";
import { incidents } from "../../../../db/in-memory-store";

export default protectedProcedure.query(async ({ ctx }) => {
  return incidents
    .filter((i) => i.userId === ctx.user.id)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .map((incident) => ({
      id: incident.id,
      type: incident.type,
      description: incident.description,
      location: incident.location,
      status: incident.status,
      severity: incident.severity,
      createdAt: incident.createdAt,
    }));
});
