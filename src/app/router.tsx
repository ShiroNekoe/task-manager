import { createBrowserRouter } from "react-router-dom";

import CaseStudyTasks from "../case-study/CaseStudyTask";


export const router = createBrowserRouter([
  {
    children: [
      { path: "/", element: <CaseStudyTasks /> },
      // ...lesson & case-study routes
    ],
  },
]);
