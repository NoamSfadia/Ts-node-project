import { NodeRepository } from "../db/dbRepo";
import { NodeInterface, NodeEntity, EdgeRow, OldNewName } from "../Interfaces";
import { Graph } from "../db/GraphRepo";
import { BadInputError, BadRequestError, HttpError, NodeNoExist } from "../Handlers/HttpErrorHandler";

export class NodeServices {

   //singleton
  private static instance : NodeServices
  private constructor() {}
  static getServices(){
    if(!this.instance){
      this.instance = new NodeServices();
    }
    return this.instance;
  }
  //singelton

  private nodeRepository = NodeRepository.getRepo();

  
  async createNode(NodeName: string) {
    const node: NodeEntity = { name: NodeName };
    if(!NodeName){throw new BadInputError('Name no good')}
      try {
    return await this.nodeRepository.createNode(node);
  } catch (err: any) {
    throw new BadRequestError('bad')
  }
  }

  async getNodeByName(name: string) {
    if(!name){throw new BadRequestError('bad')}
    try{
    return await this.nodeRepository.getNodeByName(name);
    }catch(err: any){
      throw new NodeNoExist('Node Wasnt found')
    }
  }

  async updateNode(updateName: OldNewName) {
    if(!updateName.OldName || !updateName.NewName){throw new BadRequestError('bad')}
    try{
    const node = await this.nodeRepository.getNodeByName(updateName.OldName);
    const updateNode = await this.nodeRepository.UpdateNode(node?.id!, updateName.NewName);
    return updateNode;
    }catch(err: any){
      throw new NodeNoExist('Node Wasnt found')
    }
  }
  async deleteNodeByName(name: string) {
    if(!name){throw new BadRequestError('bad')}
    try{
    return await this.nodeRepository.deleteNodeByName(name);
    }catch(err: any){
      throw new NodeNoExist('Node Wasnt found')
    }
  }

  async getAllNodes() {
    const allNodes = await this.nodeRepository.getAllNodes();
    return allNodes;
  }
}
