import React from 'react';
import styled from 'styled-components';

const javascript = [
    {
        title: "Introduction to JavaScriptFree", img: "https://geeks-react.netlify.app/static/media/feature-icon-1.d81a3fc1e4004c4b67e31168c1898c64.svg",
        name: "In et tempus dui, in porta dolor. Donec molestie a purus ut interdum. Donec quis felis dignissim, luctus libero ornare"
    },
    {
        title: "JavaScript Beginning", img: "https://geeks-react.netlify.app/static/media/feature-icon-2.35b3b77394deb3cd7ebf78b8464fab62.svg",
        name: "Malesuada fames ac turpis egesta mpor tempus tincidunt. Aliquam congue lacus ac tellus consectetur malesuada."
    },
    {
        title: "Variables and Constants", img: "https://geeks-react.netlify.app/static/media/feature-icon-3.7cfb20a1964dfcd934da6b2267d68bc9.svg",
        name: "Aliquam pulvinar eros a dictur vitae diam imperdiet, ornare turpis vequet elit nec, imperdiet lectuna liquam qs."
    },
    {
        title: "Types and Operators", img: "https://geeks-react.netlify.app/static/media/feature-icon-4.4e54d5c3aeac9d9d151971629ba18abf.svg",
        name: "In lobortis quam eu augue spendisse imperdiet nec orci ipsum, tempus pharetra posuere imperdiet, lacinia a nisl."
    },
]


const CourseStyled = styled.div`
width: 100%;
background-color: #e1e8f0;
`;

export default function CourseDescriptionPage() {
    return (

        <CourseStyled>
            <div className=' py-5'>
                <div className="container">
                    <div className="row ">
                        <div className="col-12 text-center py-5">
                            <a className='fs-4' href="#">Course Description</a>
                            <h4 className='fs-2 py-3'> What will you learn?</h4>
                            <p>Vanilla JS is a fast, lightweight, cross-platformframework for building incredible, <br /> powerful JavaScript applications.</p>
                        </div>


                        {javascript.map((js) => {
                            return (
                                <div className="col-lg-6 mb-4">
                                    <div className="card p-5">
                                        <div className='cardTop d-flex flex-row gap-4'>
                                            <img
                                                className="rounded-circle bg-primary"
                                                src={js.img}
                                                alt={js.name}
                                            />

                                            <div>
                                                <h3>{js.title}</h3>
                                                <div className='d-flex justify-content-center gap-4'>
                                                    <span>Courses - 1 </span>
                                                    <span>6 Lessons </span>
                                                    <span>1 HOUR 12 MIN</span>
                                                </div>

                                            </div>
                                        </div>
                                        <p className='py-2'> {js.name} </p>
                                        <a href="#">View Chapter Details +</a>
                                    </div>
                                </div>
                            )
                        })}

                    </div>
                </div>
            </div>
        </CourseStyled>
    )
}
