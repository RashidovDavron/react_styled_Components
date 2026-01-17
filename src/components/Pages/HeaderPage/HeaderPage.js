import { faChevronDown, faMoon } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";
import StyledButton from "../../Button";
import { faBars } from "@fortawesome/free-solid-svg-icons/faBars";

const links = [
    { title: "Browse", icon: true },
    { title: "Landings", icon: true },
    { title: "Pages", icon: true },
    { title: "Accounts", icon: true },
    { title: "...", icon: false },
];


const HeaderStyled = styled.header`
  height: 60px;
  background-color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  border-bottom: 2px solid #f7f7f7;
  border-top: 2px solid #f7f7f7;
`;

function HeaderPage() {
    return (
        <HeaderStyled>
            {/* LEFT SIDE */}
            <div className="d-flex align-items-center gap-4">
                <img
                    src="https://geeks-react.netlify.app/static/media/logo.e22c846d87ff5a1252df471397badc6d.svg"
                    alt="logo"
                />

                <ul className="d-flex align-items-center gap-4 m-0 p-0 d-none d-lg-flex">
                    {links.map((link, index) => (
                        <li
                            key={index}
                            className="list-unstyled d-flex align-items-center gap-1 cursor-pointer"
                        >
                            <a
                                href="#"
                                className="text-decoration-none text-dark fw-medium"
                            >
                                {link.title}
                            </a>

                            {link.icon && (
                                <FontAwesomeIcon icon={faChevronDown} className="small" />
                            )}
                        </li>
                    ))}
                </ul>

                <input
                    type="text"
                    className="form-control d-none d-lg-flex"
                    placeholder="Search Courses"
                    style={{ width: "180px" }}
                />
            </div>

            {/* RIGHT SIDE */}
            <div className="d-flex align-items-center justify-contnet-center gap-2 ">
                <FontAwesomeIcon className="d-none d-lg-flex" icon={faMoon} />
                <StyledButton className="d-none d-lg-flex" bgColor="white" color="#324154">
                    Sign In
                </StyledButton>
                <StyledButton className="d-none d-lg-flex" bgColor="#754fff">
                    Sign Up
                </StyledButton>
                <StyledButton className="d-lg-none p-2" bgColor="white" color="#754fff">
                    <FontAwesomeIcon icon={faBars} />
                </StyledButton>
            </div>
        </HeaderStyled>
    );
}

export default HeaderPage;
