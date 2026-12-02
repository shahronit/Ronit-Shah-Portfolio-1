import { z } from "zod";

export const inquiryTypes = [
  "Full-Time Opportunity",
  "Contract / Consulting",
  "Salesforce QA Engagement",
  "Test Automation Consultation",
  "General Inquiry",
] as const;

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required").max(120),
  email: z.string().email("Valid email required"),
  company: z.string().max(120).optional().or(z.literal("")),
  inquiryType: z.enum(inquiryTypes),
  message: z.string().min(10, "Please share a few details").max(5000),
  website: z.string().max(0).optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;