import Router from "@koa/router";
import { graphServices } from "../Services/graphServices";
import { handle } from "../Handlers/FunctionCtxHandler";
import { decodeBody } from "../Handlers/validateBody";
import { SrcTrgtCodec } from "../Codecs";

const router = new Router();
const graphService = graphServices.getServices();

router.get('/connectedComponents', handle(graphService.connectedComponents).bind(graphService));
router.get('/detectCycle', handle(graphService.detectCycles).bind(graphService));
router.get('/allDegrees', handle(graphService.allDegrees).bind(graphService));
router.get('/allPaths', decodeBody(SrcTrgtCodec), handle(graphService.allPaths).bind(graphService));
export default router;