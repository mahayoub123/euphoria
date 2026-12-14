import { createSlice } from "@reduxjs/toolkit";
import model1 from "../assets/HShirts.png";
import model2 from "../assets/OTS.png";
import model3 from "../assets/PTS.png";
import model4 from "../assets/cg.png";
import model5 from "../assets/shirts.png";

export interface Zone {
  id: number;
  image: string;
}

const initialState: Zone[] = [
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
];

const zoneSlice = createSlice({
  name: "zone",
  initialState,
  reducers: {},
});

export default zoneSlice.reducer;
