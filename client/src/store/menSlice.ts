import { createSlice } from "@reduxjs/toolkit";
import model1 from "../assets/F1.png";
import model2 from "../assets/F2.png";
import model3 from "../assets/F3.png";
import model4 from "../assets/F4.png";
import model5 from "../assets/F5.png";
import model6 from "../assets/F6.png";
import model7 from "../assets/F7.png";
import model8 from "../assets/F8.png";
export interface Men {
  id: number;
  image: string;
}

const initialState: Men[] = [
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
  {
    id: 5,
    image: model5,
  },
  {
    id: 6,
    image: model6,
  },
  {
    id: 7,
    image: model7,
  },
  {
    id: 8,
    image: model8,
  },
];

const menSlice = createSlice({
  name: "men",
  initialState,
  reducers: {},
});

export default menSlice.reducer;
