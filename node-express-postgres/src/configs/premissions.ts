export const routePermission = {
    POST: {
        '/api/v1/users': 'create-user',
        '/api/v1/stories': 'create-story',
    },
    GET: {
        '/api/v1/users': 'view-users',
        '/api/v1/users/:id': 'view-user',
        '/api/v1/stories': 'view-stories',
        '/api/v1/stories/:id': 'view-story',
        '/api/v1/stories/author/:authorUsername': 'view-author-stories',
    },
    PATCH: {
        '/api/v1/users/:id': 'update-user',
        '/api/v1/stories/:id': 'update-story',
    },
    DELETE: {
        '/api/v1/users/:id': 'delete-user',
        '/api/v1/stories/:id': 'delete-story',
    },
};

export const userPermissions = {
    POST: ['create-story'],
    GET: ['view-user', 'view-stories', 'view-story', 'view-author-stories'],
    PATCH: ['update-user', 'update-story'],
    DELETE: ['delete-story'],
};

export const adminPermissions = {
    ...userPermissions,
    POST: [...userPermissions.POST, 'create-user'],
    GET: [...userPermissions.GET, 'view-users'],
    DELETE: [...userPermissions.DELETE, 'delete-user'],
};

export enum UserRole {
    ADMIN = '1',
    USER = '2',
}
