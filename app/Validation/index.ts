import z from 'zod';


export const UserSignupValidation = z.object({
    name: z.string()
    .trim()
    .min(4, "Name must be atleast 4 character long.")
    .max(20, "Name must equal or less than 20 character long."),
    email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Imvalid email address"),
    password: z.string().min(8, "Password must be atleast 8 characters.").max(20, "Password must be either equal to or less than 20 characters.")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain at least one uppercase letter, one lowercase letter, and one number."
    )
});

