
"use client"; //tell next this belongs to the client-side

import { useState } from "react";
import axios from "axios"
import {
  Button,
  CircularProgress,
  Paper,
  TextField,
} from "@mui/material";
import {
  AutoAwesome,
  LightbulbOutlined,
} from "@mui/icons-material";

import { useNotification } from "@/context/NotificationProvider";
import { userEnergyProfile } from "@/lib/api";

const MAX_CHARACTERS = 1000; //maximum charchters accepted
const MIN_CHARACTERS = 20; //min charcters accepted

export default function OnboardingPage() {
  const [energyProfile, setEnergyProfile] = useState(""); //state that holds the user profile
  const [loading, setLoading] = useState(false); //prevents double clicking and sending a request twice

  const { notify } = useNotification(); //notifcations

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => { //when someone clilcs submit this function is called
   //React.FormEVent.. typescript type describing a form event
    event.preventDefault(); //prevent browser from reloading after form submission, pass event to be able to do this 

    const trimmedProfile = energyProfile.trim(); // trim to remove whitespaces

    if (!trimmedProfile) {
      notify("Please describe your energy patterns first.", "warning");
      return;
    } //if user has not iflled show notification and end submission of file

    if (trimmedProfile.length < MIN_CHARACTERS) {
      notify(
        `Please write at least ${MIN_CHARACTERS} characters.`,
        "warning"
      );
      return;
    } //if statement is below min charchetrs show notification

    try {
      setLoading(true); //set it to true to disable button and show spinner

      const response = await userEnergyProfile(trimmedProfile);
       const{message}= response
        notify(message ?? "Energy Profile Created!", "success")
      console.log("Energy profile:", trimmedProfile);
    }    catch (error) {
            const message = axios.isAxiosError(error)
                ? error.response?.data?.message
                : undefined;  
            notify(
                Array.isArray(message)
                ? message.join(", ")
                : message ?? "Login failed. Please try again.",
                "error",
            );
            }  finally {setLoading(false);}};
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10 flex items-center justify-center">
      {/*  min-h screen gives us a full screen background, it the height of the screen */}
      <div className="w-full max-w-2xl">
    {/* w-full max-w-2xl means use available width,and dont allow container to be wider than 2xl */}
        {/* Welcome heading */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
              <AutoAwesome sx={{color: "#0f172b",fontSize: "30px"}}/> 
            </div>
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-300">
            Your personal planning experience
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&lsquo;s understand your energy.
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-slate-300">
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
              border: "1px solid #e2e8f0",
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

              <p className="mb-4 text-sm leading-6 text-slate-600">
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
                  ) } 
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
                      borderColor: "#cbd5e1",
                    },
                    "&:hover fieldset": {
                      borderColor: "#818cf8",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#4f46e5",
                      borderWidth: "2px",
                    },
                  },
                  "& .MuiInputBase-input": {
                    fontSize: "14px",
                    lineHeight: 1.8,
                    color: "#0f172a",
                  },
                }}
              />
            {/* character counter */}
              <div className="mt-2 flex justify-end">
                <span
                  className={`text-xs ${
                    energyProfile.length >= MAX_CHARACTERS
                      ? "text-red-500"
                      : "text-slate-400"
                  }`}
                > {/* for the charcters counter if the letters are above max charcter change the color to red if not its in grey*/}
                  {energyProfile.length}/{MAX_CHARACTERS}
                </span>
              </div>
            </div>

            {/* Helpful suggestions */}
            <div className="mb-7 rounded-2xl bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2">
                <LightbulbOutlined sx={{ color: "#0f172a" }} />
                <p className="text-sm font-semibold text-slate-900">
                  Not sure what to write?
                </p>
              </div>

              <ul className="space-y-2 text-sm leading-6 text-slate-600">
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
              disabled={loading || energyProfile.trim().length < MIN_CHARACTERS}
              className="normal-case"
              sx={{
                minHeight: "50px",
                borderRadius: "14px",
                backgroundColor: "#0f172b",
                color: "#ffffff",
                border: "1px solid #e2e8f0",
                fontSize: "15px",
                fontWeight: 600,
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#e2e8f0",
                  boxShadow: "none",
                },
                "&.Mui-disabled": {
                  backgroundColor: "#cbd5e1",
                  color: "#64748b",
                },
              }}
            >
              {loading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                "Continue"
              )}
            </Button>

            <p className="mt-4 text-center text-xs leading-5 text-slate-500">
              Your answers will help us create a planning experience that
              works with your natural energy patterns.
            </p>
          </form>
        </Paper>

        <p className="mt-6 text-center text-xs text-slate-300">
          You can update your energy profile as we learn more about your habits.
        </p>
      </div>
    </main>
  );
}
