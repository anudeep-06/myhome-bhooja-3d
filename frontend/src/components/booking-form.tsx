"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Apartment } from "@/lib/apartments";
import {
  Send, LoaderCircle, CheckCircle2, AlertCircle
} from "lucide-react";

export default function BookingForm({
  apartment
}: {
  apartment: Apartment;
}) {

  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const inFlight = useRef(false);

  async function handleSubmit(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (inFlight.current || !apartment.available) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    inFlight.current = true;
    setSending(true);
    setSuccess("");
    setError("");
    setReference("");

    try {

      const apiUrl =
        process.env.NEXT_PUBLIC_BOOKING_API_URL ||
        (process.env.NODE_ENV === "development"
          ? "http://localhost:4000"
          : "");

      if (!apiUrl) {
        throw new Error("Booking service is not configured.");
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/book-viewing`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          signal: AbortSignal.timeout(45000),
          body: JSON.stringify({
            name: String(data.get("name") || "").trim(),
            email: String(data.get("email") || "").trim(),
            phone: String(data.get("phone") || "").trim(),
            date: String(data.get("date") || ""),
            message: String(data.get("message") || "").trim(),
            apartment: apartment.id
          })
        }
      );

      const result = await response.json().catch(() => null);

      if (response.status === 422) {
        throw new Error("Please check your entered details.");
      }

      if (!response.ok || !result?.success) {
        throw new Error(
          typeof result?.message === "string"
            ? result.message
            : "Unable to submit your viewing request."
        );
      }

      setSuccess("Your viewing request has been sent successfully.");
      setReference(result.reference);
      form.reset();

    } catch (err) {

      if (err instanceof Error &&
          (err.name === "TimeoutError" ||
           err.name === "AbortError")) {

        setError(
          "The request timed out. Check whether it was received before retrying."
        );

      } else {

        setError(
          err instanceof TypeError
            ? "Cannot connect to the booking service."
            : err instanceof Error
              ? err.message
              : "Something went wrong. Please try again."
        );

      }

    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-busy={sending}
    >

      <fieldset disabled={!apartment.available || sending}>

        <div className="booking-grid">

          <label>
            Full name *
            <input
              name="name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              placeholder="Enter your full name"
            />
          </label>

          <label>
            Email address *
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="Enter your email address"
            />
          </label>

          <label>
            Phone number *
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              minLength={7}
              maxLength={20}
              placeholder="+91 XXXXX XXXXX"
            />
          </label>

          <label>
            Preferred viewing date *
            <input
              name="date"
              type="date"
              required
            />
          </label>

          <label className="message-field">
            Additional message
            <textarea
              name="message"
              rows={4}
              maxLength={2000}
              placeholder="Tell us about your requirements..."
            />
          </label>

        </div>

        <button
          type="submit"
          className="primary submit-booking"
          disabled={sending || !apartment.available}
        >
          {sending ? (
            <>
              <LoaderCircle
                size={19}
                className="booking-spinner"
              />
              Sending request...
            </>
          ) : (
            <>
              <Send size={18} />
              Request a viewing
            </>
          )}
        </button>

      </fieldset>

      {success && (
        <div className="booking-success" role="status">
          <CheckCircle2 size={26} />
          <div>
            <strong>Request submitted successfully!</strong>
            <p>{success}</p>
            <p>Booking reference: <b>{reference}</b></p>
          </div>
        </div>
      )}

      {error && (
        <div className="booking-error" role="alert">
          <AlertCircle size={23} />
          <div>
            <strong>Unable to submit request</strong>
            <p>{error}</p>
          </div>
        </div>
      )}

      <p className="blueprint-note">
        This is an educational demonstration.
        Please use test contact details.
        Requests are delivered to the demo administrator,
        not My Home Group.
      </p>

    </form>
  );
}
