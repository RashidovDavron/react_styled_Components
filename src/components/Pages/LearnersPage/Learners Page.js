import React from 'react'
import styled from 'styled-components'
import StyledButton from '../../Button'

const LearnersPageStyled = styled.div`
    background-color: #f2f6fa;
`;

export default function LearnersPage() {
    return (

        <LearnersPageStyled>
            <div className='container text-center py-5'>
                <h3>Join more than 1 million learners worldwide</h3>
                <p>Effective learning starts with assessment. Learning a new skill is hard work—Signal makes it easier.</p>

                <StyledButton className='me-2' bgColor={'#754fff'}>Start Learning for Free</StyledButton>
                <StyledButton bgColor={'#0ea3e8'}>Geeks for Business</StyledButton>
            </div>
        </LearnersPageStyled>
    )
}
