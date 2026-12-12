
import { z } from "zod";

export const createCustomerSchema = z
  .object({
    fullName: z.string().trim().min(1, "Full name is required"),
    phone: z
      .string()
      .trim()
      .min(7, "Phone should be at least 7 characters"),
  })
  .strict();

export const updateCustomerSchema = z
  .object({
    phone: z
      .string()
      .trim()
      .min(7, "Phone should be at least 7 characters")
      .optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update",
  });

export const paramsSchema = z
  .object({
    id: z.uuid("Invalid customer ID"),
  })
  .strict();

