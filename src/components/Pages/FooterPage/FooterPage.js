import React from 'react'
import styled from 'styled-components'

const FooterPageStyled = styled.div`
    min-height: 60px;
    border-top: 1px solid #e1e8f0;
    display: flex;
    align-items: center;
`

export default function FooterPage() {
    return (
        <FooterPageStyled>
            <div className="container">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

                    <span>© 2024 Geeks-UI, Inc. All Rights Reserved</span>

                    <div className="d-flex flex-wrap align-items-center  gap-3">
                        <a href="#" className="text-decoration-none text-muted">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-decoration-none text-muted">
                            Cookie Notice
                        </a>
                        <a href="#" className="text-decoration-none text-muted">
                            Do Not Sell My Personal Information
                        </a>
                        <a href="#" className="text-decoration-none text-muted">
                            Terms of Use
                        </a>
                    </div>

                </div>
            </div>
        </FooterPageStyled>
    );
}

