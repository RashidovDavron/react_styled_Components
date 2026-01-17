import { faCheck, faClock, faUserAlt, faVideoCamera } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import styled from 'styled-components';
import StyledButton from '../../Button/index';
import { faFacebook, faGoogle, faTwitter } from '@fortawesome/free-brands-svg-icons';

const arreys = [
    { title: "Shareable Certificate" },
    { title: "Flexible Deadlines" },
    { title: "100% Online Courses" },
    { title: "Approx.24 hours" },
]

const VanillaRow = styled.div`
  

  .col-lg-6 {
    display: flex;
    flex-direction: column;
    justify-content: end;
    gap: 40px;
    padding: 40px 0;
    min-height: 500px;


    h2{
        font-size: 46px;
        font-weight: bold;
    }
    p{
        color: #65758c;
        font-family: Inter, "sans-serif";
        font-size: 20px;
        font-weight: 500;
        padding-right: 40px;
    }

    span{
        color: #7989bd;
    }

    .createAccaunt{
        max-width: 520px;
        min-height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: end;
        padding: 30px;
        gap:20px;

        h4{
            text-align: center;
        }
        .massengerDiv{
            display: flex;
            justify-content: space-around;

            .massenger{
                background-color: #f2f6fa;
                padding: 16px;
                border-radius: 6px;
            }
        }
    }
  }

  .course-info span {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
    color: #555;
  }
`;

export default function VanillaPage() {
    return (
        <div className="container py-4">
            <VanillaRow className="row">
                {/* LEFT */}
                <div className="col-lg-6">
                    <h2>Become a Vanilla <br /> JavaScript Developer</h2>
                    <p >
                        In this tutorial, we are going to learn about JavaScript
                        (Vanilla JS) - for building incredible, powerful JavaScript
                        applications.
                    </p>

                    <div className="course-info d-flex flex-column gap-2">
                        <span>
                            <FontAwesomeIcon icon={faClock} color='#f59f0a' /> 4 Hours
                        </span>
                        <span>
                            <FontAwesomeIcon icon={faVideoCamera} color='#f59f0a' /> 12 Videos
                        </span>
                        <span>
                            <FontAwesomeIcon icon={faUserAlt} color='#f59f0a' /> 10,234+ Enrolled
                        </span>
                    </div>

                    <StyledButton bgColor="#38a169" style={{ width: "25%" }}>
                        Watch Preview
                    </StyledButton>
                </div>

                <div className="col-lg-6 ">
                    <div className="createAccaunt shadow ">
                        <h3>Create Free Account</h3>
                        <div className='d-flex massengerDiv'>
                            <span className='massenger'>
                                <FontAwesomeIcon icon={faGoogle} color={'#de3637'} /> Google
                            </span>
                            <span className='massenger'>
                                <FontAwesomeIcon icon={faTwitter} color={'#0ea3e8'} /> Twitter
                            </span>
                            <span className='massenger'>
                                <FontAwesomeIcon icon={faFacebook} color={'#754fff'} /> facebook
                            </span>
                        </div>
                        <h4>OR</h4>
                        <form className='d-flex gap-3 flex-column'>
                            <input type="email" class="form-control" placeholder="Email" />
                            <input type="email" class="form-control" placeholder="Password" />

                            <StyledButton bgColor="#754fff" full={true}>
                                Start Course for Free
                            </StyledButton>
                            <p>By continuing you accept the Terms of Use, Privacy Policy, and Data Policy</p>
                        </form>
                    </div>
                </div>

            </VanillaRow >
            <div className="row py-5">
                <div className="col-12">
                    <ul className='d-flex justify-content-between p-0 m-0 d-lg-flex d-sm-block' >
                        {arreys.map((arr) => {
                            return (
                                <li className='list-unstyled p-0 m-0 '>
                                    <span className='bg-warning rounded-circle me-2'>
                                        <FontAwesomeIcon icon={faCheck} />
                                    </span>
                                    {arr.title}
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </div >
    );
}
