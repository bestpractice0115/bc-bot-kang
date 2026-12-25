import React from 'react';
import { css, Global } from '@emotion/react';

const globalStyle = css`
  body {
    color: #e8eefc;
    background: #0b1020;
  }

  main {
    flex: 1;
    margin: 0;
    max-width: none;
    width: 100%;
    display: flex;
    flex-direction: column;
  }
`;

const AppLayout = ({ children }) => {
  return (
    <>
      <Global styles={[globalStyle]} />
      {/* <Header /> */}
      <main style={{width:'100%'}}>{children}</main>
      {/* <Footer /> */}
    </>
  );
};

export default AppLayout;
