import { useState, useEffect } from "react"

const Navbar = () => {
    const [darkMode, setDarkMode] = useState(false)

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark")
        } else {
            document.documentElement.classList.remove("dark")
        }
    }, [darkMode])

    return (
        <div className="navbar">
            <h1><span>FAME</span> CO.</h1>

            <div className="icons">
                {/* Lua / Sol */}
                <svg
                    onClick={() => setDarkMode(!darkMode)}
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                >
                    <path
                        d="M16.5 13C19.0768 13 21.2397 11.228 21.8366 8.83604C21.4087 8.94287 20.961 8.99958 20.5 8.99958C17.4624 8.99958 15 6.53715 15 3.49958C15 3.03881 15.0567 2.59128 15.1634 2.16357C12.7717 2.76068 11 4.92345 11 7.50003C11 8.41275 11.2223 9.27355 11.6158 10.0312M5 7V3M3 5H7M6 22C3.79086 22 2 20.2091 2 18C2 16.0221 3.43551 14.3796 5.32148 14.0573C6.12876 11.697 8.3662 10 11 10C13.2882 10 15.2772 11.2809 16.2892 13.1648C16.6744 13.0574 17.0805 13 17.5 13C19.9853 13 22 15.0147 22 17.5C22 19.9853 19.9853 22 17.5 22C13.6667 22 9.83333 22 6 22Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>

                {/* Sininho */}
                <svg
                    className="icon"
                    viewBox="0 0 24 24"
                    fill="none"
                >
                    <path
                        d="M16 9V6C16 3.79 14.21 2 12 2C9.79 2 8 3.79 8 6V9M3.6 10.35L3 16.75C2.82 18.57 2.74 19.48 3.04 20.18C3.3 20.8 3.77 21.31 4.36 21.63C5.03 22 5.94 22 7.77 22H16.23C18.06 22 18.97 22 19.64 21.63C20.23 21.31 20.7 20.8 20.96 20.18C21.26 19.48 21.18 18.57 21.01 16.75L20.41 10.35C20.26 8.82 20.19 8.05 19.85 7.47C19.54 6.95 19.09 6.55 18.55 6.29C17.94 6 17.17 6 15.63 6H8.37C6.83 6 6.06 6 5.45 6.29C4.91 6.55 4.46 6.95 4.15 7.47C3.81 8.05 3.74 8.82 3.6 10.35Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
        </div>
    )
}

export default Navbar
