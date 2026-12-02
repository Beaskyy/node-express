import { z } from "zod";

export const createCustomerSchema = z
  .object({
    fullName: z.string().trim().min(1, "Fullname is required"),
    phone: z.string().trim().min(7, "Phone should be at least 7 characters"),
    email: z.string().email().optional(),
  })
  .strict();

export const updateCustomerSchema = z
  .object({
    phone: z.string().trim().optional(),
    email: z.email().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update",
  });

export const paramsSchema = z
  .object({
    id: z.string().uuid("Invalid customer ID"),
  })
  .strict();
