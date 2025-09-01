import { errorMessage } from "../response.js";



const errorHandler = (err, req, res, next) => {
    console.log('Error occurred:', err);
    if(err.code){
        errorMessage({code: err.code})
        .then((response) => {
            return res.status(422).json(response.data);
        })
    } else if (res && !res.headersSent) {
        return res.status(err.statusCode || 500).json({
            status: false,
            data: {
                error: err.name,
                description: err.message
            }
        })
    }
};

export default errorHandler;