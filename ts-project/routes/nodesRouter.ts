import Router from "@koa/router";
import {  NodeServices } from "../Services/NodeServices";
import { decodeBody } from "../Handlers/validateBody";
import { NodeNameCodec, OldNewCodec } from "../Codecs";
import { handle } from "../Handlers/FunctionCtxHandler";

const router = new Router();
const node_Service = NodeServices.getServices();

router.post("/createNode", decodeBody(NodeNameCodec) ,handle(node_Service.createNode.bind(node_Service)));
router.get('/nodeByName', decodeBody(NodeNameCodec), handle(node_Service.getNodeByName.bind(node_Service)));
router.put('/updateNode', decodeBody(OldNewCodec), handle(node_Service.updateNode.bind(node_Service)));
router.delete('/deleteNode',decodeBody(NodeNameCodec), handle(node_Service.deleteNodeByName.bind(node_Service)));
router.get('/allNodes', handle(node_Service.getAllNodes.bind(node_Service)));
export default router;
