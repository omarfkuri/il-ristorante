const darkToggle = document.querySelector("#darkToggle") as HTMLButtonElement;
const media = matchMedia("(prefers-color-scheme: dark)");

const DARK_CLASS = "darkMode";

function isDarkMode(): boolean {
  return document.body.classList.contains(DARK_CLASS);
}

function setDarkMode(enabled: boolean): void {
  document.body.classList.toggle(DARK_CLASS, enabled);
}

setDarkMode(media.matches);

media.onchange = e =>
{
  setDarkMode(e.matches);
}

darkToggle.onclick = () =>
{
  setDarkMode(!isDarkMode());
}
