import React from "react";
import styled from "styled-components";

const reklamalar = [
    { img: "https://geeks-react.netlify.app/static/media/gray-logo-stripe.6b556d06bcc209f1c051bbdb399131f0.svg" },
    { img: "https://geeks-react.netlify.app/static/media/gray-logo-airbnb.5908aac3e8062333869d580f4b2f3d59.svg" },
    { img: "https://geeks-react.netlify.app/static/media/gray-logo-discord.2e0bae69d24feccf4efdd3f80746031b.svg" },
    { img: "https://geeks-react.netlify.app/static/media/gray-logo-intercom.870602b99ded665ecf0c2d5b2ffeb8c4.svg" },
    { img: "https://geeks-react.netlify.app/static/media/gray-logo-pinterest.928eaa29223a809cc5554847139d26a9.svg" },
    { img: "https://geeks-react.netlify.app/static/media/gray-logo-netflix.a47db6eaf2de7327844f27eb230da39c.svg" },
];

const YouSelfStyled = styled.section`
  min-height: 500px;
  padding: 60px 0;

  .row {
    align-items: center;
  }
`;

const LeftCol = styled.div`
  padding: 40px;
  display: flex;
  justify-content: center;

  .cards {
    width: 70%;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  @media (max-width: 992px) {
    .cards {
      width: 100%;
    }
  }
`;

const StatsRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
`;

const LogosWrapper = styled.div`
  margin-top: 32px;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    max-width: 120px;
    opacity: 0.7;
  }
`;

export default function YouSelfPage() {
    return (
        <YouSelfStyled>
            <div className="container">
                <div className="row justify-content-center">

                    {/* LEFT */}
                    <LeftCol className="col-lg-6">
                        <div className="cards">
                            <h4 className="text-primary">YOUR INSTRUCTOR</h4>

                            <h3>
                                Hi, I’m James Davies, <br />
                                I will be taking you through <br /> lessons.
                            </h3>

                            <p>
                                Create beautiful website with this Geeks UI <br />
                                template. Get started building a site today.
                            </p>

                            <StatsRow>
                                <div>
                                    <h3>45</h3>
                                    <p>Lessons</p>
                                </div>

                                <div>
                                    <h3>10,500+</h3>
                                    <p>Students</p>
                                </div>

                                <div>
                                    <h3>12+</h3>
                                    <p>Learning Hours</p>
                                </div>
                            </StatsRow>
                        </div>
                    </LeftCol>

                    {/* RIGHT */}
                    <div className="col-lg-6 text-center">
                        <img
                            className="img-fluid"
                            src="https://geeks-react.netlify.app/static/media/instructor-img.1ed9cc40ee4734876e12.png"
                            alt="Instructor"
                        />
                    </div>

                    {/* TITLE */}
                    <div className="col-12 text-center mt-5">
                        <h4 className="text-primary">
                            Trusted by top-tier product companies
                        </h4>
                    </div>

                    {/* LOGOS */}
                    {reklamalar.map((reklama, index) => (
                        <LogosWrapper
                            key={index}
                            className="col-6 col-sm-4 col-md-4 col-lg-2"
                        >
                            <img src={reklama.img} alt="logo" />
                        </LogosWrapper>
                    ))}

                </div>
            </div>
        </YouSelfStyled>
    );
}
