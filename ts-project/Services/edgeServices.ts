import { NodeRepository } from "../db/dbRepo";
import { NodeNoExist } from "../Handlers/HttpErrorHandler";
import { EdgeRow, SrcTrgtBody } from "../Interfaces";

export class edgeServices {
  //singleton
  private static instance: edgeServices;
  private constructor() {}
  static getServices() {
    if (!this.instance) {
      this.instance = new edgeServices();
    }
    return this.instance;
  }
  //singelton

  private nodeRepository = NodeRepository.getRepo();

  async createEdge(SrcTrgtbody: SrcTrgtBody) {
    try {
      const source_node = await this.nodeRepository.getNodeByName(
        SrcTrgtbody.SourceName
      );
      const target_node = await this.nodeRepository.getNodeByName(
        SrcTrgtbody.TargetName
      );
      if (!source_node || !target_node) {
        throw new NodeNoExist("node wasnt found");
      }
      return await this.nodeRepository.createEdge(source_node, target_node);
    } catch (error) {
      throw new NodeNoExist("node wasnt found");
    }
  }

  async getEdgeByName(SrcTrgtbody: SrcTrgtBody) {

      try {
      const source_node = await this.nodeRepository.getNodeByName(
        SrcTrgtbody.SourceName
      );
      const target_node = await this.nodeRepository.getNodeByName(
        SrcTrgtbody.TargetName
      );
      if (!source_node || !target_node) {
        throw new NodeNoExist("node wasnt found");
      }
      return await this.nodeRepository.getEdgeByNames(source_node.id, target_node.id);
    } catch (error) {
      throw new NodeNoExist("node wasnt found");
    }
  }

  
  async deleteEdgeByName(SrcTrgtbody: SrcTrgtBody) {
    try {
      const source_node = await this.nodeRepository.getNodeByName(
        SrcTrgtbody.SourceName
      );
      const target_node = await this.nodeRepository.getNodeByName(
        SrcTrgtbody.TargetName
      );
      if (!source_node || !target_node) {
        throw new NodeNoExist("node wasnt found");
      }
      return await this.nodeRepository.deleteEdgeByNames(source_node.name, target_node.name);
    } catch (error) {
      throw new NodeNoExist("node wasnt found");
    }
  }
  
  async getAllEdges() {
    return this.nodeRepository.getAllEdges();
  }
}
