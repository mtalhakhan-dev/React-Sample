import logo from "./react-logo.png";
export default function Header() {
    return (
        <>
        <nav className="Navbar">
            <img src={logo} className="image" alt="ReactLogo" />
            <h1 className="logoTitle">ReactFacts</h1>
        </nav>
        </>
    );
}