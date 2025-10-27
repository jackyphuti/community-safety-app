import { z } from "zod";
import { publicProcedure } from "../../../create-context";
import { incidents } from "../../../../db/in-memory-store";

export default publicProcedure
  .input(
    z.object({
      type: z.enum([
        "harassment",
        "assault",
        "threat",
        "stalking",
        "domestic_violence",
        "suspicious_activity",
        "other",
      ]),
      description: z.string().min(10),
      location: z.object({
        latitude: z.number(),
        longitude: z.number(),
        address: z.string().optional(),
      }),
      isAnonymous: z.boolean(),
      severity: z.enum(["low", "medium", "high", "critical"]),
      media: z.array(z.string()).optional(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    const newIncident = {
      id: `incident_${Date.now()}_${Math.random().toString(36).slice(2)}`,
      userId: input.isAnonymous ? undefined : ctx.user?.id,
      type: input.type,
      description: input.description,
      location: input.location,
      isAnonymous: input.isAnonymous,
      status: "pending" as const,
      severity: input.severity,
      media: input.media,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    incidents.push(newIncident);

    return {
      id: newIncident.id,
      message: "Incident reported successfully",
    };
  });
