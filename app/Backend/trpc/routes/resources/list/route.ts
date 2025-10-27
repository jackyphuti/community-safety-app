import { publicProcedure } from "../../../create-context";
import { resources } from "../../../../db/in-memory-store";

export default publicProcedure.query(async () => {
  return resources.map((resource) => ({
    id: resource.id,
    title: resource.title,
    type: resource.type,
    description: resource.description,
    phoneNumber: resource.phoneNumber,
    website: resource.website,
    category: resource.category,
    language: resource.language,
    availableHours: resource.availableHours,
    isEmergency: resource.isEmergency,
  }));
});
