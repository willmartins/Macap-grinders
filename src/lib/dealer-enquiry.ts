import { z } from "zod";

import { isCountryCode } from "@/lib/countries";
import { sanityFileUrl } from "@/lib/security";

export const salesChannels = [
  { value: "cafe-hospitality", label: "Café & hospitality supply" },
  { value: "roastery-wholesale", label: "Roastery wholesale" },
  { value: "showroom-retail", label: "Showroom / retail" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "service", label: "Service & maintenance" },
] as const;

export type SalesChannel = (typeof salesChannels)[number]["value"];

const channelValues = salesChannels.map((item) => item.value) as [SalesChannel, ...SalesChannel[]];

export function salesChannelLabel(value: string): string {
  return salesChannels.find((item) => item.value === value)?.label || value;
}

export const dealerEnquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your full name.").max(100),
  company: z.string().trim().min(1, "Enter your company name.").max(160),
  email: z.string().trim().email("Enter a valid work email address.").max(120),
  country: z.string().refine((code) => isCountryCode(code), "Choose your country or region."),
  website: z
    .string()
    .trim()
    .max(200)
    .superRefine((value, ctx) => {
      if (!value) return;
      try {
        const url = new URL(value);
        if (url.protocol !== "https:" && url.protocol !== "http:") {
          ctx.addIssue({ code: "custom", message: "Enter a full website address, or leave it blank." });
        }
      } catch {
        ctx.addIssue({ code: "custom", message: "Enter a full website address, or leave it blank." });
      }
    }),
  channels: z
    .array(z.enum(channelValues, { message: "Choose a sales channel from the list." }))
    .max(5, "Choose up to five sales channels."),
  notes: z.string().trim().max(4000, "Keep this under 4000 characters."),
  marketingOptIn: z.boolean(),
  source: z.string().trim().max(200),
  companyWebsite: z.string().max(200),
  turnstileToken: z.string().optional(),
});

export type DealerEnquiryInput = z.infer<typeof dealerEnquirySchema>;

export const dealerStepSchemas = {
  1: dealerEnquirySchema.pick({ name: true, email: true, country: true }),
  2: dealerEnquirySchema.pick({ company: true, website: true, channels: true }),
  3: dealerEnquirySchema.pick({ notes: true, marketingOptIn: true }),
} as const;

export type DealerStep = keyof typeof dealerStepSchemas;

const stepOrder: DealerStep[] = [1, 2, 3];

export const dealerStepMeta: Record<DealerStep, { title: string; label: string }> = {
  1: { title: "About you", label: "1 About you" },
  2: { title: "Your business", label: "2 Your business" },
  3: { title: "Your market", label: "3 Your market" },
};

export function readDealerStep(formData: FormData, step: DealerStep) {
  const parsed = readDealerEnquiry(formData);
  if (parsed.success) return { success: true as const, data: parsed.data };
  const fields = dealerFieldErrors(parsed.error);
  const allowed = Object.keys(dealerStepSchemas[step].shape);
  const stepFields: Record<string, string> = {};
  for (const key of allowed) {
    if (fields[key]) stepFields[key] = fields[key];
  }
  // Later steps can be empty while this step is checked, so ignore their errors.
  if (Object.keys(stepFields).length) return { success: false as const, fieldErrors: stepFields };
  return { success: true as const, data: null };
}

export function previousDealerStep(step: DealerStep): DealerStep | null {
  const index = stepOrder.indexOf(step);
  return index > 0 ? stepOrder[index - 1] : null;
}

export function nextDealerStep(step: DealerStep): DealerStep | null {
  const index = stepOrder.indexOf(step);
  return index < stepOrder.length - 1 ? stepOrder[index + 1] : null;
}

export type DealerEnquiryResult = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
  packUrl?: string | null;
  packTitle?: string | null;
  packFilename?: string | null;
};

export function dealerFieldErrors(error: z.ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fields[key]) fields[key] = issue.message;
  }
  return fields;
}

export function readDealerEnquiry(formData: FormData) {
  const channels = formData.getAll("channels").flatMap((value) => (typeof value === "string" ? [value] : []));
  return dealerEnquirySchema.safeParse({
    name: formData.get("name"),
    company: formData.get("company"),
    email: formData.get("email"),
    country: formData.get("country"),
    website: formData.get("website") || "",
    channels,
    notes: formData.get("notes") || "",
    marketingOptIn: formData.get("marketingOptIn") === "yes",
    source: formData.get("source") || "",
    companyWebsite: formData.get("companyWebsite") || "",
    turnstileToken: formData.get("cf-turnstile-response") || undefined,
  });
}

/** The download button only accepts a Sanity file on the CDN. */
export function dealerPackDownload(value: unknown): string | null {
  return typeof value === "string" ? sanityFileUrl(value) : null;
}
