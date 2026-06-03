import { env } from "../../config/env.service.js"

export const ApiError = ({
    status = 400,
    message = "Something went wrong",
    extra = undefined
} = {}) => {
    const err = new Error(message)
    err.status = status
    err.extra = extra
    return err
}

export const BadRequestException = ({ message = "Bad Request", extra = undefined } = {}) => {
    return ApiError({ status: 400, message, extra })
}

export const UnauthorizedException = ({ message = "Unauthorized error", extra = undefined } = {}) => {
    return ApiError({ status: 401, message, extra })
}

export const ForbiddenException = ({ message = "Forbidden error", extra = undefined } = {}) => {
    return ApiError({ status: 403, message, extra })
}

export const NotFoundException = ({ message = "Not found error", extra = undefined } = {}) => {
    return ApiError({ status: 404, message, extra })
}