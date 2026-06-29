import { NodeInterface, EdgeRow } from "../Interfaces";
export class Graph {
  nodes: NodeInterface[];
  edges: EdgeRow[];

  constructor(nodes: NodeInterface[], edges: EdgeRow[]) {
    this.nodes = nodes;
    this.edges = edges;
  }

  // Build adjacency list from edges
  private buildAdjacencyList(): Map<number, number[]> {
    const adj = new Map<number, number[]>();
    for (const node of this.nodes) {
      adj.set(node.id, []);
    }
    for (const edge of this.edges) {
      adj.get(edge.source_id)!.push(edge.target_id);
      adj.get(edge.target_id)!.push(edge.source_id); //if directed remove this line
    }
    return adj;
  }

  private dfs(
    nodeId: number,
    NodesVisited: Set<number>,
    component: number[],
    adj: Map<number, number[]>
  ) {
    NodesVisited.add(nodeId);
    component.push(nodeId);

    for (const neighbor of adj.get(nodeId)!) {
      if (!NodesVisited.has(neighbor)) {
        this.dfs(neighbor, NodesVisited, component, adj);
      }
    }
  }

  // Find connected components
  public connectedComponents(): number[][] {
    const visited = new Set<number>();
    const components: number[][] = [];
    const adj = this.buildAdjacencyList();

    for (const node of this.nodes) {
      if (!visited.has(node.id)) {
        const component: number[] = [];
        this.dfs(node.id, visited, component, adj);
        components.push(component);
      }
    }
    return components;
  }

  public detectCyclesUndirected(): number[][] {
    const visited = new Set<number>();
    const adj = this.buildAdjacencyList();
    const cycles: number[][] = [];
    const path: number[] = [];

    const dfs = (nodeId: number, parentId: number | null) => {
      visited.add(nodeId);
      path.push(nodeId);

      for (const neighbor of adj.get(nodeId) || []) {
        if (!visited.has(neighbor)) {
          dfs(neighbor, nodeId);
        } else if (neighbor !== parentId && path.includes(neighbor)) {
          const cycleStart = path.indexOf(neighbor);
          const cycle = path.slice(cycleStart);
          cycles.push([...cycle, neighbor]);
        }
      }

      path.pop();
    };

    for (const node of this.nodes) {
      if (!visited.has(node.id)) dfs(node.id, null);
    }

    return cycles;
  }
  public allDegrees(): Map<number, number> {
    const adj = this.buildAdjacencyList();
    const visited = new Set<number>();
    const degrees = new Map<number, number>();

    const dfs = (nodeId: number) => {
      visited.add(nodeId);
      degrees.set(nodeId, adj.get(nodeId)?.length || 0);

      for (const neighbor of adj.get(nodeId) || []) {
        if (!visited.has(neighbor)) {
          dfs(neighbor);
        }
      }
    };

    for (const node of this.nodes) {
      if (!visited.has(node.id)) {
        dfs(node.id);
      }
    }

    return degrees;
  }
  public detectAllPaths(source_id: number, target_id: number): number[][] {
    const adj = this.buildAdjacencyList();
    const allPaths: number[][] = [];
    const path: number[] = [];

    const dfs = (current: number) => {
        path.push(current);

        if (current === target_id) {
            allPaths.push([...path]);
        } else {
            for (const neighbor of adj.get(current) || []) {
                if (!path.includes(neighbor)) {
                    dfs(neighbor);
                }
            }
        }

        path.pop(); 
    };

    dfs(source_id);
    return allPaths;
}
}
