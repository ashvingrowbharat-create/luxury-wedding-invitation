
"use client";

import { useState } from "react";

export default function RSVP() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("");
  const [guests, setGuests] = useState("1");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !attendance) {
      return;
    }

    setSubmitted(true);
  }

  return (
    <section className="bg-[#fffaf2] px-5 py-24 text-center">
      <p className="text-xs tracking-[5px] text-[#a88b68]">
        KINDLY RESPOND
      </p>

      <h2 className="mt-5 font-serif text-4xl italic text-[#344b60]">
        RSVP
      </h2>

      <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#8d7861]">
        Please let us know if you will be joining us on our special day.
      </p>

      {submitted ? (
        <div className="mx-auto mt-10 max-w-md border border-[#e5d8c5] bg-[#f8f1e7] px-6 py-12">
          <div className="text-4xl text-[#c3a77e]">♡</div>

          <h3 className="mt-5 font-serif text-3xl italic text-[#344b60]">
            Thank You!
          </h3>

          <p className="mt-5 text-sm leading-7 text-[#8d7861]">
            Thank you, {name}, for your response.
            We look forward to celebrating with you!
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex max-w-md flex-col gap-5 border border-[#e5d8c5] bg-[#f8f1e7] p-6 text-left"
        >
          {/* Guest Name */}
          <div>
            <label className="text-xs tracking-[2px] text-[#9b8061]">
              YOUR NAME
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="mt-2 w-full border border-[#e5d8c5] bg-white px-4 py-3 text-sm text-[#344b60] outline-none focus:border-[#b39772]"
            />
          </div>

          {/* Attendance */}
          <div>
            <label className="text-xs tracking-[2px] text-[#9b8061]">
              WILL YOU ATTEND?
            </label>

            <select
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
              required
              className="mt-2 w-full border border-[#e5d8c5] bg-white px-4 py-3 text-sm text-[#344b60] outline-none focus:border-[#b39772]"
            >
              <option value="">Select your response</option>
              <option value="yes">Joyfully Accept</option>
              <option value="no">Regretfully Decline</option>
            </select>
          </div>

          {/* Guest Count */}
          <div>
            <label className="text-xs tracking-[2px] text-[#9b8061]">
              NUMBER OF GUESTS
            </label>

            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="mt-2 w-full border border-[#e5d8c5] bg-white px-4 py-3 text-sm text-[#344b60] outline-none focus:border-[#b39772]"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
            </select>
          </div>

          <button
            type="submit"
            className="mt-2 w-full bg-[#344b60] py-4 text-xs tracking-[3px] text-white transition hover:bg-[#49647a]"
          >
            SEND RESPONSE
          </button>
        </form>
      )}

      <div className="mt-12 text-3xl text-[#c3a77e]">❀</div>
    </section>
  );
}
