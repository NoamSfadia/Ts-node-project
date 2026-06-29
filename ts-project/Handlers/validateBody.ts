import { Codec, Either } from "purify-ts";
import { BadInputError} from "./HttpErrorHandler";
import { Context, Next } from "koa";

export function decodeBody<C extends Codec<any>>(codec: C) {
  return async (ctx: Context, next: Next) => {
    const result: Either<BadInputError | string, any> = codec.decode(ctx.request.body)
      .mapLeft(msg => new BadInputError(String(msg)))

    if (result.isLeft()) {
      const err = result.extract()
      ctx.status = err instanceof BadInputError ? err.status : 400
      ctx.body = { message: err instanceof BadInputError ? err.message : String(err) }
      return
    }
    const value = result.extract() 
    ctx.state.validated = value
    await next()
  }
}
export function encodeBody<C extends Codec<any>>(codec: C, data: any, ctx: Context) {
  const encoded = codec.encode(data)
  ctx.body = encoded
}
