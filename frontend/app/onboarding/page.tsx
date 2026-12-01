"use client"; // tell Next.js this belongs to the client-side

import { useState } from "react";
import axios from "axios";
import {useRouter} from 'next/navigation'
import {
  Button,
  CircularProgress,
  Paper,
  TextField,
} from "@mui/material";

import {
  LightbulbOutlined,
} from "@mui/icons-material";

import { useNotification } from "@/context/NotificationProvider";
import { userEnergyProfile } from "@/lib/api";
import { dmSans, playfair } from "@/ui/font";

const MAX_CHARACTERS = 1000; // maximum characters accepted
const MIN_CHARACTERS = 20; // minimum characters accepted

export default function OnboardingPage() {
  const [energyProfile, setEnergyProfile] = useState(""); // state that holds the user profile
  const [loading, setLoading] = useState(false); // prevents double clicking and sending a request twice
  const router= useRouter()
  const { notify } = useNotification(); // notifications


  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    // React.FormEvent... is a TypeScript type describing a form event

    event.preventDefault(); // prevent browser from reloading after form submission; pass event to be able to do this

    const trimmedProfile = energyProfile.trim(); // trim to remove whitespaces

    if (!trimmedProfile) {
      notify("Please describe your energy patterns first.", "warning");
      return;
    } // if user has not filled anything, show notification and end submission

    if (trimmedProfile.length < MIN_CHARACTERS) {
      notify(
        `Please write at least ${MIN_CHARACTERS} characters.`,
        "warning"
      );
      return;
    } // if statement is below minimum characters, show notification

    try {
      setLoading(true); // set it to true to disable button and show spinner

      const response = await userEnergyProfile(trimmedProfile);

      const { message } = response;

      notify(message ?? "Energy Profile Created!", "success");

      console.log("Energy profile:", trimmedProfile);
      router.replace('/dashboard')

    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;

      notify(
        Array.isArray(message)
          ? message.join(", ")
          : message ?? "Something went wrong. Please try again.",
        "error"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className={`${dmSans.className} min-h-screen bg-[#FAFAF8] px-4 py-12 flex items-center justify-center`}
    >
      {/* min-h-screen gives us a full screen background; it is the height of the screen */}

      <div className="w-full max-w-2xl">
        {/* w-full max-w-2xl means use available width, and don't allow the container to be wider than 2xl */}

        {/* Welcome heading */}
        <div className="text-center mb-8">

          {/* Small brand label */}
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-indigo-600">
            SMART PLANNER
          </p>

          {/* Playfair gives the heading a more elegant appearance */}
          <h1
            className={`${playfair.className} mt-3 text-2xl text-slate-700 sm:text-3xl`}
          >
            Lets get to know your energy.
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
            We all have different times when we feel focused, creative, and
            productive. Tell us what your energy looks like so we can help
            you plan your day around it.
          </p>
        </div>

        {/* Main form card */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: "24px",
            border: "1px solid #e8e8e5",
            padding: { xs: "20px", sm: "32px" },
            backgroundColor: "#ffffff",
          }}
        >
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label
                htmlFor="energy-profile"
                className="mb-2 block text-base font-semibold text-slate-900"
              >
                When do you usually feel most productive?
              </label>

              <p className="mb-4 text-sm leading-6 text-slate-500">
                Describe your energy levels throughout the day. There are no
                right or wrong answers.
              </p>

              <TextField
                id="energy-profile"
                fullWidth
                multiline
                minRows={6}
                maxRows={10}
                placeholder="For example: I usually have the most energy in the morning, especially between 8 AM and 11 AM. I tend to feel less focused after lunch..."
                value={energyProfile}
                onChange={(event) =>
                  setEnergyProfile(
                    event.target.value.slice(0, MAX_CHARACTERS)
                  )
                }
                disabled={loading}
                slotProps={{
                  htmlInput: {
                    maxLength: MAX_CHARACTERS,
                    "aria-label": "Describe your daily energy patterns",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "14px",
                    backgroundColor: "#ffffff",
                    alignItems: "flex-start",

                    "& fieldset": {
                      borderColor: "#e2e8f0",
                    },

                    "&:hover fieldset": {
                      borderColor: "#a5b4fc",
                    },

                    "&.Mui-focused fieldset": {
                      borderColor: "#6366f1",
                      borderWidth: "1.5px",
                    },
                  },

                  "& .MuiInputBase-input": {
                    fontSize: "14px",
                    lineHeight: 1.8,
                    color: "#1e293b",
                  },

                  "& .MuiInputBase-input::placeholder": {
                    color: "#94a3b8",
                    opacity: 1,
                  },
                }}
              />

              {/* Character counter */}
              <div className="mt-2 flex justify-end">
                <span
                  className={`text-xs ${
                    energyProfile.length >= MAX_CHARACTERS
                      ? "text-red-500"
                      : "text-slate-400"
                  }`}
                >
                  {/* for the characters counter, if the letters are above the maximum characters, change the color to red; otherwise it stays grey */}

                  {energyProfile.length}/{MAX_CHARACTERS}
                </span>
              </div>
            </div>

            {/* Helpful suggestions */}
            <div className="mb-7 rounded-2xl border border-slate-100 bg-[#FAFAFA] p-4">
              <div className="mb-3 flex items-center gap-2">
                <LightbulbOutlined
                  sx={{
                    color: "#6366f1",
                    fontSize: "21px",
                  }}
                />

                <p className="text-sm font-semibold text-slate-800">
                  Not sure what to write?
                </p>
              </div>

              <ul className="space-y-2 text-sm leading-6 text-slate-500">
                <li>• I am most productive early in the morning.</li>
                <li>• My energy usually peaks in the afternoon.</li>
                <li>• I work better at night when things are quiet.</li>
                <li>• My energy levels change from day to day.</li>
              </ul>
            </div>

            {/* Submit button */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={
                loading ||
                energyProfile.trim().length < MIN_CHARACTERS
              }
              sx={{
                minHeight: "50px",
                borderRadius: "14px",
                backgroundColor: "#3730a3",
                color: "#ffffff",
                fontSize: "15px",
                fontWeight: 600,
                textTransform: "none",
                boxShadow: "none",

                "&:hover": {
                  backgroundColor: "#312e81",
                  boxShadow: "none",
                },

                "&.Mui-disabled": {
                  backgroundColor: "#e2e8f0",
                  color: "#94a3b8",
                },
              }}
            >
              {loading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                "Continue"
              )}
            </Button>

            <p className="mt-4 text-center text-xs leading-5 text-slate-400">
              Your answers will help us create a planning experience that
              works with your natural energy patterns.
            </p>
          </form>
        </Paper>

        <p className="mt-6 text-center text-xs text-slate-400">
          You can update your energy profile as we learn more about your habits.
        </p>
      </div>
    </main>
  );
}
