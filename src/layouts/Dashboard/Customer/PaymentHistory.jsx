import React, { memo } from 'react';
import PropTypes from 'prop-types';
import useAuth from '../../../hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import useAxiosPublic from '../../../hooks/useAxiosPublic';
import userAxiosSecure from '../../../hooks/userAxiosSecure';

const PaymentHistory =() => {
   const {user} = useAuth();
   const axiosSecure = userAxiosSecure();
   const {data:payment=[]} = useQuery({
    queryKey:["payments",user?.email],
    enabled: !!user?.email,
    queryFn: async()=>{
      const res = await axiosSecure.get(`/payments/${user?.email}`);
      console.log(res.data);
      return res.data;
    }

   })
  return (
    <div>
      <h1>Hi</h1>
    </div>
  );
};

PaymentHistory.propTypes = {
  
};

export default PaymentHistory;