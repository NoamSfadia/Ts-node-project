import { Context } from "koa";
import { UnexpectedError } from "./HttpErrorHandler";

type ServiceFn<TBody = any, TResult = any> = (
  body: TBody,
  ctx: Context
) => Promise<TResult>;

export const handle =
  <TBody, TResult>(fn: ServiceFn<TBody, TResult>) =>
  async (ctx: Context) => {
    try {
      const result = await fn(ctx.state.body as TBody, ctx);

      ctx.status = 200;
      ctx.body = result;
    } catch (err: any) {
      throw new UnexpectedError("Unexpected Error");
    }
  };