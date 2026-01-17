import styled from "styled-components";

const StyledButton = styled.button`
    padding: 10px 20px;
    border-radius: 8px;
    outline: none;
    color: white;
    
    &:hover{
        
    }

    span{
        padding: 4px 7px;
        border-radius: 6px;
        background-color: green;
        font-size: 13px;
    }

    background-color: ${(props) => props.bgColor || "black"};
    color: ${(props) => props.color || "white"};
    border: 1px solid ${(props) => props.border || "#cad4e0"};
    width: ${(props) => (props.full ? "100%" : "auto")};



`;


export default StyledButton;