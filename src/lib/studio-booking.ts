// Confirmed public booking facts only; no customer data or private address.
export const bookingCalendar = {
  url: "https://link.digitalgracemarketing.com.au/widget/bookings/global-podcast-network",
  timezone: "Australia/Sydney",
} as const;

export const singleSessions = [
  { tier: "Good", name: "Self-Record", price: 199, description: "Operate the studio equipment yourself.", features: ["Access to the full studio kit", "Self-operated recording session", "Raw video files", "Raw audio files"], captionedClips: 0, episodeEdit: false },
  { tier: "Better", name: "Assisted", price: 399, description: "Record with camera and sound support.", features: ["Camera and sound operator", "Audio level monitoring", "All raw video and audio files", "3 captioned clips"], captionedClips: 3, episodeEdit: false },
  { tier: "Best", name: "Done For You", price: 599, description: "From recording to a finished episode.", features: ["Studio operator", "Full episode edit", "5 captioned clips"], captionedClips: 5, episodeEdit: true },
] as const;
export const sessionHours = 1;
export const sessionDuration = `${sessionHours} hour`;
export const subscriptionPlans = [
  { frequency: "Fortnightly", sessionsPerMonth: 2, prices: [169, 509, 849] },
  { frequency: "Weekly", sessionsPerMonth: 4, prices: [319, 959, 1599] },
] as const;
export const subscriptionTerms = { minimumMonths: 3, rolloverMonths: 1, priorityBooking: true } as const;
export const addOns = [
  { name: "Extra hour", price: 50, unit: "per hour" },
  { name: "Extra captioned clip", price: 45, unit: "each" },
  { name: "Episode edit on a Good session", price: 199, unit: "per edit" },
] as const;
export const bookingTerms = {
  gstIncluded: false, depositRefundable: false, depositAmount: null, balanceDue: "session-day",
  freeRescheduleNoticeHours: 48, freeReschedules: 1, fullChargeUnderHours: 24,
  noShowCharge: "full", between24And48Hours: null,
  studioCancellationOptions: ["refund", "free-reschedule"], lateArrivalExtendsSession: false, earlyArrivalAllowed: true, earlyArrivalMinutes: null, termsAcceptanceRequired: true,
  addressRelease: ["booking-confirmed", "deposit-confirmed"], promotionalConsentApproved: false,
} as const;
export const formatStudioPrice = (price: number) => `$${price.toLocaleString("en-AU")}`;

export type StudioPackage = typeof singleSessions[number];
export type PackageTier = StudioPackage["tier"];
// Add only provider-verified package-specific links; no speculative prefill parameters.
export const packageBookingLinks: Partial<Record<PackageTier, string>> = {};
export function getBookingUrl(tier?: PackageTier) {
  const packageUrl = tier ? packageBookingLinks[tier] : undefined;
  return packageUrl ?? `${bookingCalendar.url}?timezone=${encodeURIComponent(bookingCalendar.timezone)}`;
}

export const publicBookingPolicies = [
  { title: "Deposits & payment", text: "Deposits are non-refundable. The remaining payment is due on the day of your podcast session." },
  { title: "Rescheduling & no-shows", text: "More than 48 hours’ notice allows one free reschedule. Under 24 hours’ notice or a no-show is charged in full." },
  { title: "If the studio cancels", text: "You may choose a refund or a free reschedule." },
  { title: "Late arrivals", text: "Your session must still finish at the originally booked end time." },
  { title: "Early arrival", text: "You may arrive before your scheduled session to prepare and set up equipment. The early arrival time is confirmed by studio management with your booking." },
  { title: "Address & studio instructions", text: "The full studio address is shared privately only after your booking and deposit payment are confirmed. Studio instructions are provided after confirmed deposit payment." },
  { title: "Music & content rights", text: "You must own or have the appropriate rights to all music and content you bring to the studio. Booking does not automatically grant promotional rights to your content." },
] as const;