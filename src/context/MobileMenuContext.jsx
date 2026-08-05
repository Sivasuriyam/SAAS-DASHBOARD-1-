import { createContext, useContext } from "react";

export const MobileMenuContext = createContext({ openMobile: () => {} });

export const useMobileMenu = () => useContext(MobileMenuContext);
