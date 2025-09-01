import errorCode from "./errorHandling.js/errorCode.js";

export const successMessage = async (req) => {
  return {
    data: { status: true, data: req.data },
    code: 200,
  };
};

export const errorMessage = async (req) => {
    console.log('error message', req);
    
  const error = {
    code: req.code || 500,
    description: errorCode[`${req.code}`] || "Internal Server Error",
  };
  return {
    data: { status: false, error },
    code: req.statusCode,
  };
};
