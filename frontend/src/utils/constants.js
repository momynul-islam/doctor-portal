import { createContext } from "react";

export const AuthContext = createContext(null);

export const PER_PAGE = 10;

export const DEPARTMENTS = [
  "Cataract",
  "Retina",
  "Glaucoma",
  "Cornea",
  "Pediatric",
  "Oculoplasty",
  "Neuro",
];

export const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const SESSION_TYPES = ["consultation", "surgery"];
