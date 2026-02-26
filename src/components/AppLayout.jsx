import React from 'react';
import Layout from './Layout';
import { Outlet } from 'react-router-dom';

const AppLayout = ({ children }) => {
  return (
    <Layout>
      {children || <Outlet />}
    </Layout>
  );
};

export default AppLayout;