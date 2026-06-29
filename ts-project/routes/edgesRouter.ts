import Router from "@koa/router";
import { edgeServices } from "../Services/edgeServices";
import { decodeBody } from "../Handlers/validateBody";
import { SrcTrgtCodec } from "../Codecs";
import { handle } from "../Handlers/FunctionCtxHandler";

const router = new Router();
const edgeService = edgeServices.getServices();

router.post("/createEdge", decodeBody(SrcTrgtCodec), handle(edgeService.createEdge.bind(edgeService)));
router.get('/edgeByName', decodeBody(SrcTrgtCodec), handle(edgeService.getEdgeByName.bind(edgeService))); 
router.delete('/deleteEdge', decodeBody(SrcTrgtCodec), handle(edgeService.deleteEdgeByName.bind(edgeService)));
export default router;