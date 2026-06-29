import { Graph } from "../db/GraphRepo";
import { BadRequestError, NodeNoExist } from "../Handlers/HttpErrorHandler";
import { NodeInterface, EdgeRow, SrcTrgtBody } from "../Interfaces";
import { edgeServices } from "./edgeServices";
import { NodeServices } from "./NodeServices";

export class graphServices {
  //singleton
  private static instance: graphServices;
  private constructor() {}
  static getServices() {
    if (!this.instance) {
      this.instance = new graphServices();
    }
    return this.instance;
  }
  //singelton

  private edge_Service = edgeServices.getServices();
  private node_Service = NodeServices.getServices();

  async buildGraph(): Promise<Graph> {
    const nodes: NodeInterface[] = await this.node_Service.getAllNodes();
    const edges: EdgeRow[] = await this.edge_Service.getAllEdges();
    const graph = new Graph(nodes, edges);
    return graph;
  }
  async connectedComponents() {
    const graph = await this.buildGraph();
    const components = graph.connectedComponents();
    return components;
  }
  async detectCycles() {
    const graph = await this.buildGraph();
    const cycles = graph.detectCyclesUndirected();
    return cycles;
  }
  async allDegrees() {
    const graph = await this.buildGraph();
    const degrees = graph.allDegrees();
    return degrees;
  }
  async allPaths(SrcTrgtbody: SrcTrgtBody) {
    try {
      const source_node = await this.node_Service.getNodeByName(SrcTrgtbody.SourceName);
      const target_node = await this.node_Service.getNodeByName(SrcTrgtbody.TargetName);
      const graph = await this.buildGraph();
      if (!source_node || !target_node) {
        throw new NodeNoExist("Source or target node not found");
      }

      const allPaths = graph.detectAllPaths(source_node?.id, target_node?.id);
      return allPaths;
    } catch (err: any) {
      throw new BadRequestError("bad request");
    }
  }
}
