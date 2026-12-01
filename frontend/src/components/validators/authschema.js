import { z } from "zod";
export const authschema = z.object({
    name: z.string().min(3, "Name must contain at least 3 characters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must contain at least 8 characters"),
    rollNumber: z.string().min(7, "Roll number must contain at least 7 characters"),
});