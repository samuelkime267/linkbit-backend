import { z } from "zod";

export const shortenUrlSchema = z.object({
  url: z.url("Invalid URL format"),
});

export type ShortenUrlType = z.infer<typeof shortenUrlSchema>;
