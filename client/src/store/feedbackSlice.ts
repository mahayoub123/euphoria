import { createSlice } from "@reduxjs/toolkit";

import P1 from "../assets/P1.png";
import P2 from "../assets/P2.png";
import P3 from "../assets/P3.png";
import P4 from "../assets/P1.png";
export interface Feedback {
  id: number;
  title: string;
  desc: string;
  img: string;
}

const initialState: Feedback[] = [
  {
    id: 1,
    title: "Floyd Miles",
    img: P1,
    desc: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollitAmet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit",
  },
  {
    id: 2,
    title: "Ronald Richards",
    img: P2,
    desc: "ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
  },
  {
    id: 3,
    title: "Savannah Nguyen",
    img: P3,
    desc: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.",
  },
  {
    id: 4,
    title: "Dianne Russell",
    img: P4,
    desc: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.",
  },
];

const feedbackSlice = createSlice({
  name: "feedback",
  initialState,
  reducers: {},
});

export default feedbackSlice.reducer;
