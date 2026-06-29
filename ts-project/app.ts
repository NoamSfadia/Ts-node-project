import Koa from 'koa';
import router  from './routes/index';
import bodyParser from 'koa-bodyparser';

const app = new Koa();
app.use(bodyParser());
app.use(router.routes());
app.use(router.allowedMethods());

app.listen(3000, () => {
  console.log('http://localhost:3000, Ctrl + C to close the server!');
});
