export interface IInteraction {
    id?: string;
    parentId: string;
    parentType: string;
    childId: string;
    childType: string;
    createdAt?: Date;
}
