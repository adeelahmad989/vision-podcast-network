// Confirmed public booking facts only; no customer data or private address.
export const bookingCalendar = {
  url: "https://link.digitalgracemarketing.com.au/widget/bookings/global-podcast-network",
  timezone: "Australia/Sydney",
} as const;

export const singleSessions = [
  { tier: "Good", name: "Self-Record", price: 199, description: "Operate the studio equipment yourself.", features: ["Access to the full studio kit", "Self-operated recording session", "Raw video files", "Raw audio files"], captionedClips: 0, episodeEdit: false },
  { tier: "Better", name: "Assisted", price: 299, description: "Record with camera and sound support.", features: ["Camera and sound operator", "Audio level monitoring", "All raw video and audio files", "3 captioned clips"], captionedClips: 3, episodeEdit: false },
  { tier: "Best", name: "Done For You", price: 499, description: "From recording to a finished episode.", features: ["Studio operator", "Full episode edit", "5 captioned clips"], captionedClips: 5, episodeEdit: true },
] as const;
export const sessionHours = 2;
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
  gstIncluded: true, depositRefundable: false, depositAmount: null, balanceDue: "session-day",
  freeRescheduleNoticeHours: 48, freeReschedules: 1, fullChargeUnderHours: 24,
  noShowCharge: "full", between24And48Hours: null,
  studioCancellationOptions: ["refund", "free-reschedule"], lateArrivalExtendsSession: false,
  addressRelease: ["booking-confirmed", "deposit-confirmed"], promotionalConsentApproved: false,
} as const;
export const formatStudioPrice = (price: number) => `$${price.toLocaleString("en-AU")}`;