import Router from "@koa/router";
import nodesRouter from "./nodesRouter";
import edgesRouter from "./edgesRouter";
import graphRouter from "./graphRouter";

const router = new Router();

router.get("/ping", (ctx) => {
  const start = Date.now();
  ctx.body = { ok: true, ping: Date.now() - start };
});

router.use("/nodes", nodesRouter.routes());
router.use("/edges", edgesRouter.routes());
router.use("/graph", graphRouter.routes());

export default router;