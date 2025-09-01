const responseHandler = (res, status, message, data, totalCount) => {
  const resData = {
    status,
    message,
    data,
    status,
    message,
    data,
    totalCount,
  };
  return res.status(status).json(resData);
};

export default responseHandler;
