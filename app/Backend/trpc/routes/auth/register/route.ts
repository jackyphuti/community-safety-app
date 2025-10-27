import { z } from "zod";
import { publicProcedure } from "../../../create-context";
import { users } from "../../../../db/in-memory-store";
import { hashPassword, generateToken } from "../../../../utils/auth";
import { TRPCError } from "@trpc/server";

export default publicProcedure
  .input(
    z.object({
      email: z.string().email(),
      password: z.string().min(6),
      fullName: z.string().min(2),
      phoneNumber: z.string().optional(),
    })
  )
  .mutation(async ({ input }) => {
    const existingUser = users.find((u) => u.email === input.email);
    if (existingUser) {
      throw new TRPCError({ code: "CONFLICT", message: "User already exists" });
    }

    const newUser = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2)}`,
      email: input.email,
      passwordHash: hashPassword(input.password),
      fullName: input.fullName,
      phoneNumber: input.phoneNumber,
      emergencyContacts: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    users.push(newUser);

    const token = generateToken(newUser.id);

    return {
      user: {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName,
        phoneNumber: newUser.phoneNumber,
      },
      token,
    };
  });
