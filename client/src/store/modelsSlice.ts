import { createSlice } from "@reduxjs/toolkit";
import model1 from "../assets/M1.png";
import model2 from "../assets/M2.png";
import model3 from "../assets/M3.png";
import model4 from "../assets/M4.png";

export interface Models {
  id: number;
  image: string;
}

const initialState: Models[] = [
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

const modelsSlice = createSlice({
  name: "models",
  initialState,
  reducers: {},
});

export default modelsSlice.reducer;
