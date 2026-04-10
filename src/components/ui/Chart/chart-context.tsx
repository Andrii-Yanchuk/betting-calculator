import * as React from "react";

import type { ChartContextProps } from "./types.ts";

const ChartContext = React.createContext<ChartContextProps | null>(null);

export { ChartContext };
