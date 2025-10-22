import React, { Fragment } from "react";
const Header = ({ total }) => {
  return (
    <Fragment>
      <h1>Class Monitor Vote</h1>
      <p>Total Votes: {total}</p>
    </Fragment>
  );
};

export default Header;
