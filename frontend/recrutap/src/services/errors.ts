import axios from 'axios'

const DEFAULT_MESSAGE = "Something went wrong. Please try again."

export const getApiErrorMessage = (error: unknown, fallback = DEFAULT_MESSAGE): string => {
    if(!axios.isAxiosError(error)) return fallback

    const apiError = error.response?.data?.error

    if (typeof apiError === "string") return apiError

    if (Array.isArray(apiError)) {
        return apiError.map((issue) => issue.message).join(' ')
    }

    return fallback
}