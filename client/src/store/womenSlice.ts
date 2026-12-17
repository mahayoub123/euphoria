import { createSlice } from "@reduxjs/toolkit";
import womenmodel1 from "../assets/W1.png";
import womenmodel2 from "../assets/W2.png";
import womenmodel3 from "../assets/W3.png";
import womenmodel4 from "../assets/W4.png";

export interface Women {
  id: number;
  image: string;
}

const initialState: Women[] = [
  {
    id: 1,
    image: womenmodel1,
  },
  {
    id: 2,
    image: womenmodel2,
  },
  {
    id: 3,
    image: womenmodel3,
  },
  {
    id: 4,
    image: womenmodel4,
  },
];

const womenSlice = createSlice({
  name: "women",
  initialState,
  reducers: {},
});

export default womenSlice.reducer;
