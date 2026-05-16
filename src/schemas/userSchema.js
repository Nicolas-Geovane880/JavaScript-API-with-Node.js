import { z } from "zod";

export const userCreateSchema = z.object ({
    name: z.string ({ required_error: "The name must be informed."}).min (10, "Name minimum length is 10."),
    email: z.string ({ required_error: "The email must be informed."
    }).email ("Invalid email"),
    password: z.string ({ required_error: "The password must be informed."}).min (6, "Password minimum length is 6."),
});

export const userUpdateSchema = userCreateSchema.partial ();