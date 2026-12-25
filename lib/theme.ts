export const themeKey = "theme";

/**
 * Runs in <head> before first paint, so there is no flash of the wrong theme.
 * Follows the system setting, live, until the visitor picks a theme with the toggle.
 */
export const themeScript = `(function(){
var q=matchMedia("(prefers-color-scheme: dark)");
function set(){var t=null;try{t=localStorage.getItem("${themeKey}")}catch(e){}
if(t!=="dark"&&t!=="light")t=q.matches?"dark":"light";
document.documentElement.setAttribute("data-theme",t)}
set();q.addEventListener("change",set)})()`;
