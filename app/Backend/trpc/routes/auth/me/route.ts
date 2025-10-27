import { protectedProcedure } from "../../../create-context";

export default protectedProcedure.query(async ({ ctx }) => {
  return {
    id: ctx.user.id,
    email: ctx.user.email,
    fullName: ctx.user.fullName,
    phoneNumber: ctx.user.phoneNumber,
    emergencyContacts: ctx.user.emergencyContacts,
  };
});
