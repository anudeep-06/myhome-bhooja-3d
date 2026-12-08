import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import nodemailer from "nodemailer";

const port = Number(process.env.PORT || 4000);

const frontendUrl =
  process.env.FRONTEND_URL || "http://localhost:3000";

const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const bookingEmail = process.env.BOOKING_EMAIL;

if (!smtpUser || !smtpPass || !bookingEmail) {
  throw new Error("Missing SMTP environment variables");
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT || 465),
  secure: true,
  auth: {
    user: smtpUser,
    pass: smtpPass
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 20000
});

// Basic in-memory rate limiting
let attempts: number[] = [];

const apartmentTypes = [
  "3 Bed Corner",
  "2 Bed Classic",
  "2 Bed Deluxe",
  "3 Bed Premium"
];

const app = new Elysia({
  serve: {
    maxRequestBodySize: 16384
  }
})

.use(cors({
  origin: frontendUrl,
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  credentials: false
}))

.get("/", () => ({
  project: "My Home Bhooja - Unofficial Demo",
  message: "Booking API is running"
}))

.get("/health", () => ({
  status: "healthy",
  backend: "Bun + Elysia"
}))

.post("/api/book-viewing", async ({ body, set, request }) => {

  const origin = request.headers.get("origin");

  if (origin && origin !== frontendUrl) {
    set.status = 403;
    return {
      success: false,
      message: "Origin not allowed"
    };
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const phone = body.phone.trim();
  const message = body.message.trim();

  if (name.length < 2) {
    set.status = 400;
    return {
      success: false,
      message: "Enter a valid name."
    };
  }

  if (!/^\+?[0-9 ()-]{7,20}$/.test(phone)) {
    set.status = 400;
    return {
      success: false,
      message: "Enter a valid phone number."
    };
  }

  const preferredDate = new Date(
    body.date + "T00:00:00Z"
  );

  const today = new Date().toLocaleDateString(
    "sv-SE",
    { timeZone: "Asia/Kolkata" }
  );

  if (
    Number.isNaN(preferredDate.getTime()) ||
    preferredDate.toISOString().slice(0, 10) !== body.date ||
    body.date < today
  ) {
    set.status = 400;
    return {
      success: false,
      message: "Choose a valid current or future date."
    };
  }

  // Validate apartment against demo inventory
  const floor = Number(body.apartment.slice(0, -2));
  const unit = Number(body.apartment.slice(-2)) - 1;

  if ((floor + unit) % 4 === 3) {
    set.status = 400;
    return {
      success: false,
      message: "This residence is currently reserved."
    };
  }

  // Limit email attempts to protect the SMTP account
  const now = Date.now();

  attempts = attempts.filter(
    time => now - time < 24 * 60 * 60 * 1000
  );

  const recent = attempts.filter(
    time => now - time < 60 * 1000
  );

  if (recent.length >= 5 || attempts.length >= 30) {
    set.status = 429;
    return {
      success: false,
      message: "Too many requests. Please try again later."
    };
  }

  attempts.push(now);

  const reference = crypto.randomUUID()
    .slice(0, 8).toUpperCase();

  const emailContent = [
    "NEW PROPERTY VIEWING REQUEST",
    "",
    "My Home Bhooja - Unofficial Assignment Demo",
    "",
    `Reference: ${reference}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Preferred Date: ${body.date}`,
    `Apartment: ${body.apartment}`,
    `Type: ${apartmentTypes[unit]}`,
    `Floor: ${floor}`,
    "",
    "Message:",
    message || "No additional message.",
    "",
    "This request is from an educational demonstration.",
    "It is not an official property booking."
  ].join("\n");

  try {

    const result = await transporter.sendMail({
      from: {
        name: "Property Viewing Demo",
        address: smtpUser
      },
      to: bookingEmail,
      replyTo: email,
      subject: `New Viewing Request - ${reference}`,
      text: emailContent
    });

    if (!result.accepted?.length) {
      throw new Error("Recipient not accepted by SMTP");
    }

    console.log(
      "Booking email accepted:",
      reference
    );

    return {
      success: true,
      reference,
      message: "Viewing request sent successfully."
    };

  } catch {
    console.error("SMTP delivery failed:", reference);

    set.status = 502;

    return {
      success: false,
      message: "Unable to send your request. Please try again."
    };
  }

}, {
  body: t.Object({
    name: t.String({
      minLength: 2,
      maxLength: 100
    }),

    email: t.String({
      format: "email",
      maxLength: 254
    }),

    phone: t.String({
      minLength: 7,
      maxLength: 20
    }),

    date: t.String({
      pattern: "^\\d{4}-\\d{2}-\\d{2}$"
    }),

    message: t.String({
      maxLength: 2000
    }),

    apartment: t.String({
      pattern: "^(?:[1-9]|1[0-2])0[1-4]$"
    })
  })
})

.listen({
  port,
  hostname: "0.0.0.0"
});

console.log(
  `My Home Bhooja Demo API running on port ${port}`
);
