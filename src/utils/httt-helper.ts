import { HttpResponse } from "../models/http-responde-model";


export const ok = async (data: any): Promise<HttpResponse> => {
    return {
    statusCode: 200,
    body: data,
};
};

export const created = async (): Promise<HttpResponse> => {
    return{
    statusCode: 201,
    body: {
        message: 'sucessful'
    },
};
};

export const badrequest = async (): Promise<HttpResponse> => {
    return {
    statusCode: 400,
    body: null,
};
};

export const unauthorized = async (data: any): Promise<HttpResponse> => {
    return {
        statusCode: 401,
        body: data,
    };
};

export const forbidden = async (data: any): Promise<HttpResponse> => {
    return {
        statusCode: 403,
        body: data,
    };
};

export const notFound = async (data: any): Promise<HttpResponse> => {
    return {
        statusCode: 404,
        body: data,
    };
};

export const conflict = async (data: any): Promise<HttpResponse> => {
    return {
        statusCode: 409,
        body: data,
    };
};

export const tooMany = async (data: any): Promise<HttpResponse> => {
    return {
        statusCode: 429,
        body: data,
    };
};

export const fail = async (error: Error): Promise<HttpResponse> => {
    return {
        statusCode: 500,
        body: error.message,
    };
};

export const noContent = async (): Promise<HttpResponse> => {
    return {
        statusCode: 204,
        body: null,
    };
};