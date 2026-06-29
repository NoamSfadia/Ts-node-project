import { DevDB } from "./KnexSetup";
import { NodeInterface, EdgeInterface, EdgeRow, NodeEntity } from "../Interfaces";

const Tables = {
  nodes: "nodes",
  edges: "edges",
} as const;

export class NodeRepository {

  //singleton
  private static instance : NodeRepository
  private constructor() {}
  static getRepo(){
    if(!this.instance){
      this.instance = new NodeRepository();
    }
    return this.instance;
  }
  //singelton

  async createNode(node: NodeEntity) {
   try {
    const [id] = await DevDB<NodeInterface>(Tables.nodes)
      .insert({ name: node.name })
      .returning("id");
    return id;
  } catch (err) {
    // pass through everything
    throw err;
  }
  }

  async createEdge(source_node: NodeInterface, target_node: NodeInterface) {
    const [id] = await DevDB<EdgeRow>(Tables.edges)
      .insert(this.normalizeEdge(source_node.id, target_node.id))
      .returning("id");
    return id;
  }
  async getNodeByName(name: string) {
    const node = await DevDB<NodeInterface>(Tables.nodes)
      .where({ name })
      .first();

    return node || null;
  }
  async getNodeById(id: number) {
    const node = await DevDB<NodeInterface>(Tables.nodes)
      .where({ id })
      .first();

    return node ?? null;
  }
  async getEdgeByNames(source_id: number, target_id: number) {
    const edge = await DevDB<EdgeRow>(Tables.edges)
      .where({ source_id, target_id })
      .first();
    if (edge) {
      return {
        id: edge.id,
        source_node: await this.getNodeById(edge.source_id),
        target_node: await this.getNodeById(edge.target_id),
      } as EdgeInterface;
    }
    return null;
  }
  async UpdateNode(id: number, newName: string) {
    try {
      const [updated] = await DevDB<NodeInterface>(Tables.nodes)
        .where("id", id)
        .update({ name: newName })
        .returning("*");
      return updated;
    } catch (err: any) {
      if (err.code === "23505") {
        throw new Error(`Node with name '${newName}' already exists`);
      }
      throw err;
    }
  }
  async deleteNodeByName(name: string) {
    const deleted = await DevDB(Tables.nodes).where({ name }).del();

    if (deleted === 0) {
      throw new Error(`Node with name '${name}' not found`);
    }
    return deleted;
  }

  async deleteEdgeByNames(source_name: string, target_name: string) {
    if (!source_name || !target_name) {
      return;
    }
    const source_node = await this.getNodeByName(source_name);
    const target_node = await this.getNodeByName(target_name);
    if (!source_node || !target_node) {
      return;
    }
    const source_id = source_node.id;
    const target_id = target_node.id;
    const deleted = await DevDB(Tables.edges).where({ source_id, target_id }).del();
    if(deleted === 0)
    {
      throw new Error('Edge wasnt found');
    }
    return deleted; 
  }

  async getAllNodes(): Promise<NodeInterface[]> {
    return await DevDB<NodeInterface>(Tables.nodes).select("*");
  }

  async getAllEdges(): Promise<EdgeRow[]> {
    return await DevDB<EdgeRow>(Tables.edges).select("*");
  }

  normalizeEdge(sourceId: number, targetId: number) {
    //noramlizes the edges -> 1 to 6 is also 6 - 1 >> undirected edge.
    return {
      source_id: Math.min(sourceId, targetId),
      target_id: Math.max(sourceId, targetId),
    };
  }
}