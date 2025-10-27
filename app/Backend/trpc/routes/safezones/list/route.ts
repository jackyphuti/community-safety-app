import { publicProcedure } from "../../../create-context";
import { safezones } from "../../../../db/in-memory-store";

export default publicProcedure.query(async () => {
  return safezones.map((zone) => ({
    id: zone.id,
    name: zone.name,
    type: zone.type,
    location: zone.location,
    address: zone.address,
    phoneNumber: zone.phoneNumber,
    hours: zone.hours,
    description: zone.description,
    verified: zone.verified,
  }));
});
