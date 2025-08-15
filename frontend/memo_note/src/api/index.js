import request from '../utils/axios';

export const register = (data) => {
    return request.post('/api/users', data);
}

export const login = (data) => {
    return request.post('/api/users/login', data);
}

export const deleteUser = (data) => {
    return request.delete('/api/users', data);
}

export const updateUser = (data) => {
    return request.put('/api/users', data)
}

export const searchByUserId = (data) => {
    return request.get('/api/notebooks/searchByUserId', { params: data });
}

export const addNoteBook = (data) => {
    return request.post('/api/notebooks/', data);
}

export const deleteNoteBook = (data) => {
    return request.delete('/api/notebooks/', { data: data });
}

export const getMemos = (data) => {
    return request.get('/api/memos/', { params: data });
}

export const addMemos = (data) => {
    return request.post('/api/memos/', data);
}

export const deleteMemo = (data) => {
    return request.delete('/api/memos/', { data: data });
}

export const getMemoById = (data) => {
    return request.get('/api/memos/getMemoById', { params: data });
}