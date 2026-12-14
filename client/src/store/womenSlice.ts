import { createSlice } from "@reduxjs/toolkit";
import model1 from "../assets/W1.png";
import model2 from "../assets/W2.png";
import model3 from "../assets/W3.png";
import model4 from "../assets/W4.png";

export interface Women {
  id: number;
  image: string;
}

const initialState: Women[] = [
  {
    id: 1,
    image: model1,
  },
  {
    id: 2,
    image: model2,
  },
  {
    id: 3,
    image: model3,
  },
  {
    id: 4,
    image: model4,
  },
];

const womenSlice = createSlice({
  name: "women",
  initialState,
  reducers: {},
});

export default womenSlice.reducer;
