export const THEME_KEY = "theme";

// Выполняется до первой отрисовки, чтобы страница не мигала чужой темой.
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;
