import { env } from "../../config/env.service.js"


export const globalHandlingError = (err, req, res, next) => {

    console.log(err.stack,"from error stack");
    console.log(err.status, err.message)
    const mood= env.mood=="dev"
    console.log(mood)
    const status = err.status || 500
    const defaultMessage= "Something went wrong"
    const displayErrorMessage=err.message || defaultMessage
res.status(status).json({
    stack: mood? err.stack : null
    ,message: mood? displayErrorMessage : defaultMessage,
});
}