import { z } from "zod";
import { publicProcedure } from "../../../create-context";
import { users } from "../../../../db/in-memory-store";
import { generateToken } from "../../../../utils/auth";

export default publicProcedure
  .input(
    z.object({
      idToken: z.string(),
      email: z.string().email(),
      fullName: z.string(),
    })
  )
  .mutation(async ({ input }) => {
    let user = users.find((u) => u.email === input.email);

    if (!user) {
      user = {
        id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        email: input.email,
        fullName: input.fullName,
        passwordHash: "",
        phoneNumber: undefined,
      };
      users.push(user);
    }

    const token = generateToken(user.id);

    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        phoneNumber: user.phoneNumber,
      },
      token,
    };
  });
