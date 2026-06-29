export interface NodeInterface
{
    id : number
    name : string
}
export interface EdgeInterface
{
    id : number
    source_node : NodeInterface
    target_node : NodeInterface
}
export interface EdgeRow {id: number ,source_id: number; target_id: number }
export type NodeEntity = Omit<NodeInterface, "id">;
export type OldNewName = {OldName: string, NewName: string}
export type SrcTrgtBody = {SourceName: string, TargetName: string}