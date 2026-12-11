import Button from "./Button.jsx";

// ### Darck / light mode swicher
const ThemeToggle = () => {
  const handleClick = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <Button variant="icon" onClick={handleClick}>
      D
    </Button>
  );
};

export default ThemeToggle;
