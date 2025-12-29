const Header = ({ title = "Default Title" }) => {
    console.log("Header rendering with title:", title);
  return (
    <header>
      <h1>{title}</h1>
    </header>
  );
};

export default Header;
