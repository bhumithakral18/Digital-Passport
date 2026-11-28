import { createContext, useContext, useEffect, useMemo, useState } from "react";
const ThemeContext=createContext(null);
export function ThemeProvider({children}){
 const[theme,setTheme]=useState(()=>localStorage.getItem("dp_theme_beige_v2")||"light");
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem("dp_theme_beige_v2",theme);},[theme]);
 const toggleTheme=()=>setTheme(t=>t==="light"?"dark":"light");
 const value=useMemo(()=>({theme,toggleTheme}),[theme]);
 return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
export function useTheme(){return useContext(ThemeContext)}
