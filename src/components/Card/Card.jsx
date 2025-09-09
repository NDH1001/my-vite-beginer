import styled from "styled-components";

const CardStyle = styled.div`
  position: relative;
`;

const CardImage = styled.div`
  height: 400px;
  width: 600px;
`;

const CardInfo = styled.div`
  position: absolute;
  color: ${(props) => props.theme.colours.black};
`;
const Card = () => {
  return (
    <CardStyle>
      <CardImage>
        <img
          src="https://cdn.dribbble.com/userupload/44837013/file/59dcfa85ae69a7ed88865d3c1b5f6086.png?resize=1504x1128&vertical=center"
          alt=""
        />
      </CardImage>
      <CardInfo>
        <div>
          <span>@anderson</span>
        </div>
        <div>Life is good</div>
      </CardInfo>
    </CardStyle>
  );
};

export default Card;
